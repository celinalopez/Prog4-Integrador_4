from datetime import datetime, timezone
from typing import List, Optional

from sqlmodel import Session, select

from app.producto.model import Producto
from app.producto.schema import ProductoCreate, ProductoUpdate


def create_producto(session: Session, data: ProductoCreate) -> Producto:
    producto = Producto.model_validate(data)
    session.add(producto)
    session.commit()
    session.refresh(producto)
    return producto


def get_productos(
    session: Session,
    skip: int = 0,
    limit: int = 100,
    include_deleted: bool = False,
) -> List[Producto]:
    statement = select(Producto)
    if not include_deleted:
        statement = statement.where(Producto.deleted_at.is_(None))  # type: ignore[union-attr]
    statement = statement.offset(skip).limit(limit)
    return list(session.exec(statement).all())


def get_producto_by_id(session: Session, producto_id: int) -> Optional[Producto]:
    producto = session.get(Producto, producto_id)
    if not producto or producto.deleted_at is not None:
        return None
    return producto


def update_producto(
    session: Session, producto_id: int, data: ProductoUpdate
) -> Optional[Producto]:
    producto = get_producto_by_id(session, producto_id)
    if not producto:
        return None

    producto.nombre = data.nombre
    producto.descripcion = data.descripcion
    producto.precio_base = data.precio_base
    producto.imagenes_url = data.imagenes_url
    producto.stock_cantidad = data.stock_cantidad
    producto.disponible = data.disponible
    producto.updated_at = datetime.now(timezone.utc)

    session.add(producto)
    session.commit()
    session.refresh(producto)
    return producto


def delete_producto(session: Session, producto_id: int) -> bool:
    producto = get_producto_by_id(session, producto_id)
    if not producto:
        return False

    now = datetime.now(timezone.utc)
    producto.deleted_at = now
    producto.updated_at = now
    session.add(producto)
    session.commit()
    return True
