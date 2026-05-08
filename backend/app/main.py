import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.categoria.router import router as categoria_router
from app.core.database import create_db_and_tables
from app.core.response import ok
from app.ingrediente.router import router as ingrediente_router
from app.producto.router import router as producto_router
from app.producto_categoria.router import router as producto_categoria_router
from app.producto_ingrediente.router import router as producto_ingrediente_router

FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    yield


def create_app() -> FastAPI:
    app = FastAPI(
        title="FastAPI Catálogo de Productos",
        description=(
            "API para el dominio Catálogo de Productos: "
            "Categorías, Productos, Ingredientes y sus relaciones."
        ),
        version="2.0.0",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=[FRONTEND_ORIGIN, "http://localhost:5173"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(categoria_router)
    app.include_router(producto_router)
    app.include_router(ingrediente_router)
    app.include_router(producto_categoria_router)
    app.include_router(producto_ingrediente_router)

    @app.get("/", tags=["Health"])
    def health_check():
        return ok(message="API Catálogo de Productos en línea")

    return app


app = create_app()
