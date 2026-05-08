from datetime import datetime, timezone
from typing import List, Optional

from sqlmodel import Session, select

from app.ingrediente.model import Ingrediente
from app.ingrediente.schema import IngredienteCreate, IngredienteUpdate


def create_ingrediente(session: Session, data: IngredienteCreate) -> Ingrediente:
    ingrediente = Ingrediente.model_validate(data)
    session.add(ingrediente)
    session.commit()
    session.refresh(ingrediente)
    return ingrediente


def get_ingredientes(
    session: Session, skip: int = 0, limit: int = 100
) -> List[Ingrediente]:
    statement = select(Ingrediente).offset(skip).limit(limit)
    return list(session.exec(statement).all())


def get_ingrediente_by_id(
    session: Session, ingrediente_id: int
) -> Optional[Ingrediente]:
    return session.get(Ingrediente, ingrediente_id)


def update_ingrediente(
    session: Session, ingrediente_id: int, data: IngredienteUpdate
) -> Optional[Ingrediente]:
    ingrediente = session.get(Ingrediente, ingrediente_id)
    if not ingrediente:
        return None

    ingrediente.nombre = data.nombre
    ingrediente.descripcion = data.descripcion
    ingrediente.es_alergeno = data.es_alergeno
    ingrediente.updated_at = datetime.now(timezone.utc)

    session.add(ingrediente)
    session.commit()
    session.refresh(ingrediente)
    return ingrediente


def delete_ingrediente(session: Session, ingrediente_id: int) -> bool:
    ingrediente = session.get(Ingrediente, ingrediente_id)
    if not ingrediente:
        return False

    session.delete(ingrediente)
    session.commit()
    return True
