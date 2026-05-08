from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session

from app.categoria import schema, service
from app.core.database import get_session
from app.core.response import StandardResponse, ok

router = APIRouter(prefix="/categorias", tags=["Categorías"])


@router.post(
    "/",
    response_model=StandardResponse[schema.CategoriaRead],
    status_code=status.HTTP_201_CREATED,
)
def create_categoria(
    data: schema.CategoriaCreate,
    session: Session = Depends(get_session),
):
    categoria = service.create_categoria(session, data)
    return ok(
        data=schema.CategoriaRead.model_validate(categoria),
        message="Categoría creada correctamente",
    )


@router.get("/", response_model=StandardResponse[List[schema.CategoriaRead]])
def list_categorias(
    skip: int = 0,
    limit: int = 100,
    session: Session = Depends(get_session),
):
    categorias = service.get_categorias(session, skip=skip, limit=limit)
    return ok(
        data=[schema.CategoriaRead.model_validate(c) for c in categorias],
        message="Listado de categorías",
    )


@router.get("/{categoria_id}", response_model=StandardResponse[schema.CategoriaRead])
def get_categoria(categoria_id: int, session: Session = Depends(get_session)):
    categoria = service.get_categoria_by_id(session, categoria_id)
    if not categoria:
        raise HTTPException(status_code=404, detail="Categoría no encontrada")
    return ok(
        data=schema.CategoriaRead.model_validate(categoria),
        message="Categoría encontrada",
    )


@router.put("/{categoria_id}", response_model=StandardResponse[schema.CategoriaRead])
def update_categoria(
    categoria_id: int,
    data: schema.CategoriaUpdate,
    session: Session = Depends(get_session),
):
    categoria = service.update_categoria(session, categoria_id, data)
    if not categoria:
        raise HTTPException(status_code=404, detail="Categoría no encontrada")
    return ok(
        data=schema.CategoriaRead.model_validate(categoria),
        message="Categoría actualizada",
    )


@router.delete("/{categoria_id}", response_model=StandardResponse[None])
def delete_categoria(categoria_id: int, session: Session = Depends(get_session)):
    deleted = service.delete_categoria(session, categoria_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Categoría no encontrada")
    return ok(message="Categoría eliminada")
