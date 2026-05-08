from typing import List, Optional

from sqlmodel import Session, select

from app.producto_categoria.model import ProductoCategoria
from app.producto_categoria.schema import (
    ProductoCategoriaCreate,
    ProductoCategoriaUpdate,
)


def create_link(
    session: Session, data: ProductoCategoriaCreate
) -> ProductoCategoria:
    link = ProductoCategoria.model_validate(data)
    session.add(link)
    session.commit()
    session.refresh(link)
    return link


def list_links(session: Session) -> List[ProductoCategoria]:
    return list(session.exec(select(ProductoCategoria)).all())


def get_link(
    session: Session, producto_id: int, categoria_id: int
) -> Optional[ProductoCategoria]:
    return session.get(ProductoCategoria, (producto_id, categoria_id))


def update_link(
    session: Session,
    producto_id: int,
    categoria_id: int,
    data: ProductoCategoriaUpdate,
) -> Optional[ProductoCategoria]:
    link = get_link(session, producto_id, categoria_id)
    if not link:
        return None
    link.es_principal = data.es_principal
    session.add(link)
    session.commit()
    session.refresh(link)
    return link


def delete_link(session: Session, producto_id: int, categoria_id: int) -> bool:
    link = get_link(session, producto_id, categoria_id)
    if not link:
        return False
    session.delete(link)
    session.commit()
    return True
