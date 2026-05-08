from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session

from app.core.database import get_session
from app.core.response import StandardResponse, ok
from app.ingrediente import schema, service

router = APIRouter(prefix="/ingredientes", tags=["Ingredientes"])


@router.post(
    "/",
    response_model=StandardResponse[schema.IngredienteRead],
    status_code=status.HTTP_201_CREATED,
)
def create_ingrediente(
    data: schema.IngredienteCreate,
    session: Session = Depends(get_session),
):
    ingrediente = service.create_ingrediente(session, data)
    return ok(
        data=schema.IngredienteRead.model_validate(ingrediente),
        message="Ingrediente creado correctamente",
    )


@router.get("/", response_model=StandardResponse[List[schema.IngredienteRead]])
def list_ingredientes(
    skip: int = 0,
    limit: int = 100,
    session: Session = Depends(get_session),
):
    ingredientes = service.get_ingredientes(session, skip=skip, limit=limit)
    return ok(
        data=[schema.IngredienteRead.model_validate(i) for i in ingredientes],
        message="Listado de ingredientes",
    )


@router.get(
    "/{ingrediente_id}", response_model=StandardResponse[schema.IngredienteRead]
)
def get_ingrediente(ingrediente_id: int, session: Session = Depends(get_session)):
    ingrediente = service.get_ingrediente_by_id(session, ingrediente_id)
    if not ingrediente:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")
    return ok(
        data=schema.IngredienteRead.model_validate(ingrediente),
        message="Ingrediente encontrado",
    )


@router.put(
    "/{ingrediente_id}", response_model=StandardResponse[schema.IngredienteRead]
)
def update_ingrediente(
    ingrediente_id: int,
    data: schema.IngredienteUpdate,
    session: Session = Depends(get_session),
):
    ingrediente = service.update_ingrediente(session, ingrediente_id, data)
    if not ingrediente:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")
    return ok(
        data=schema.IngredienteRead.model_validate(ingrediente),
        message="Ingrediente actualizado",
    )


@router.delete("/{ingrediente_id}", response_model=StandardResponse[None])
def delete_ingrediente(ingrediente_id: int, session: Session = Depends(get_session)):
    deleted = service.delete_ingrediente(session, ingrediente_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")
    return ok(message="Ingrediente eliminado")
