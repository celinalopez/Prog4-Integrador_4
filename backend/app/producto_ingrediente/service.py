from typing import List, Optional

from sqlmodel import Session, select

from app.producto_ingrediente.model import ProductoIngrediente
from app.producto_ingrediente.schema import (
    ProductoIngredienteCreate,
    ProductoIngredienteUpdate,
)


def create_link(
    session: Session, data: ProductoIngredienteCreate
) -> ProductoIngrediente:
    link = ProductoIngrediente.model_validate(data)
    session.add(link)
    session.commit()
    session.refresh(link)
    return link


def list_links(session: Session) -> List[ProductoIngrediente]:
    return list(session.exec(select(ProductoIngrediente)).all())


def get_link(
    session: Session, producto_id: int, ingrediente_id: int
) -> Optional[ProductoIngrediente]:
    return session.get(ProductoIngrediente, (producto_id, ingrediente_id))


def update_link(
    session: Session,
    producto_id: int,
    ingrediente_id: int,
    data: ProductoIngredienteUpdate,
) -> Optional[ProductoIngrediente]:
    link = get_link(session, producto_id, ingrediente_id)
    if not link:
        return None
    link.es_removible = data.es_removible
    session.add(link)
    session.commit()
    session.refresh(link)
    return link


def delete_link(session: Session, producto_id: int, ingrediente_id: int) -> bool:
    link = get_link(session, producto_id, ingrediente_id)
    if not link:
        return False
    session.delete(link)
    session.commit()
    return True
