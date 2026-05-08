from datetime import datetime, timezone
from typing import List, Optional

from sqlmodel import Session, select

from app.categoria.model import Categoria
from app.categoria.schema import CategoriaCreate, CategoriaUpdate


def create_categoria(session: Session, data: CategoriaCreate) -> Categoria:
    categoria = Categoria.model_validate(data)
    session.add(categoria)
    session.commit()
    session.refresh(categoria)
    return categoria


def get_categorias(
    session: Session,
    skip: int = 0,
    limit: int = 100,
    include_deleted: bool = False,
) -> List[Categoria]:
    statement = select(Categoria)
    if not include_deleted:
        statement = statement.where(Categoria.deleted_at.is_(None))  # type: ignore[union-attr]
    statement = statement.offset(skip).limit(limit)
    return list(session.exec(statement).all())


def get_categoria_by_id(session: Session, categoria_id: int) -> Optional[Categoria]:
    categoria = session.get(Categoria, categoria_id)
    if not categoria or categoria.deleted_at is not None:
        return None
    return categoria


def update_categoria(
    session: Session, categoria_id: int, data: CategoriaUpdate
) -> Optional[Categoria]:
    categoria = get_categoria_by_id(session, categoria_id)
    if not categoria:
        return None

    categoria.nombre = data.nombre
    categoria.descripcion = data.descripcion
    categoria.imagen_url = data.imagen_url
    categoria.parent_id = data.parent_id
    categoria.updated_at = datetime.now(timezone.utc)

    session.add(categoria)
    session.commit()
    session.refresh(categoria)
    return categoria


def delete_categoria(session: Session, categoria_id: int) -> bool:
    categoria = get_categoria_by_id(session, categoria_id)
    if not categoria:
        return False

    now = datetime.now(timezone.utc)
    categoria.deleted_at = now
    categoria.updated_at = now
    session.add(categoria)
    session.commit()
    return True
