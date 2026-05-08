from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session

from app.core.database import get_session
from app.core.response import StandardResponse, ok
from app.producto_ingrediente import schema, service

router = APIRouter(prefix="/producto-ingredientes", tags=["ProductoIngrediente"])


@router.post(
    "/",
    response_model=StandardResponse[schema.ProductoIngredienteRead],
    status_code=status.HTTP_201_CREATED,
)
def create_link(
    data: schema.ProductoIngredienteCreate,
    session: Session = Depends(get_session),
):
    link = service.create_link(session, data)
    return ok(
        data=schema.ProductoIngredienteRead.model_validate(link),
        message="Asociación producto-ingrediente creada",
    )


@router.get(
    "/", response_model=StandardResponse[List[schema.ProductoIngredienteRead]]
)
def list_links(session: Session = Depends(get_session)):
    links = service.list_links(session)
    return ok(
        data=[schema.ProductoIngredienteRead.model_validate(link) for link in links],
        message="Listado de asociaciones producto-ingrediente",
    )


@router.put(
    "/{producto_id}/{ingrediente_id}",
    response_model=StandardResponse[schema.ProductoIngredienteRead],
)
def update_link(
    producto_id: int,
    ingrediente_id: int,
    data: schema.ProductoIngredienteUpdate,
    session: Session = Depends(get_session),
):
    link = service.update_link(session, producto_id, ingrediente_id, data)
    if not link:
        raise HTTPException(status_code=404, detail="Asociación no encontrada")
    return ok(
        data=schema.ProductoIngredienteRead.model_validate(link),
        message="Asociación actualizada",
    )


@router.delete(
    "/{producto_id}/{ingrediente_id}", response_model=StandardResponse[None]
)
def delete_link(
    producto_id: int,
    ingrediente_id: int,
    session: Session = Depends(get_session),
):
    deleted = service.delete_link(session, producto_id, ingrediente_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Asociación no encontrada")
    return ok(message="Asociación eliminada")
