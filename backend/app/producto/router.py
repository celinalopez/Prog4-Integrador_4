from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import Session

from app.core.database import get_session
from app.core.response import StandardResponse, ok
from app.producto import schema, service

router = APIRouter(prefix="/productos", tags=["Productos"])


@router.post(
    "/",
    response_model=StandardResponse[schema.ProductoRead],
    status_code=status.HTTP_201_CREATED,
)
def create_producto(
    data: schema.ProductoCreate,
    session: Session = Depends(get_session),
):
    producto = service.create_producto(session, data)
    return ok(
        data=schema.ProductoRead.model_validate(producto),
        message="Producto creado correctamente",
    )


@router.get("/", response_model=StandardResponse[List[schema.ProductoRead]])
def list_productos(
    skip: int = 0,
    limit: int = 100,
    session: Session = Depends(get_session),
):
    productos = service.get_productos(session, skip=skip, limit=limit)
    return ok(
        data=[schema.ProductoRead.model_validate(p) for p in productos],
        message="Listado de productos",
    )


@router.get("/{producto_id}", response_model=StandardResponse[schema.ProductoRead])
def get_producto(producto_id: int, session: Session = Depends(get_session)):
    producto = service.get_producto_by_id(session, producto_id)
    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return ok(
        data=schema.ProductoRead.model_validate(producto),
        message="Producto encontrado",
    )


@router.put("/{producto_id}", response_model=StandardResponse[schema.ProductoRead])
def update_producto(
    producto_id: int,
    data: schema.ProductoUpdate,
    session: Session = Depends(get_session),
):
    producto = service.update_producto(session, producto_id, data)
    if not producto:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return ok(
        data=schema.ProductoRead.model_validate(producto),
        message="Producto actualizado",
    )


@router.delete("/{producto_id}", response_model=StandardResponse[None])
def delete_producto(producto_id: int, session: Session = Depends(get_session)):
    deleted = service.delete_producto(session, producto_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return ok(message="Producto eliminado")
