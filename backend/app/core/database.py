import os
from typing import Generator

from sqlmodel import Session, SQLModel, create_engine

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg://postgres:admin@localhost:5432/integrador4_db",
)

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(DATABASE_URL, echo=False, connect_args=connect_args)


def create_db_and_tables() -> None:
    # Importamos los modelos para que SQLModel los registre antes de crear las tablas.
    from app.categoria.model import Categoria  # noqa: F401
    from app.ingrediente.model import Ingrediente  # noqa: F401
    from app.producto.model import Producto  # noqa: F401
    from app.producto_categoria.model import ProductoCategoria  # noqa: F401
    from app.producto_ingrediente.model import ProductoIngrediente  # noqa: F401

    SQLModel.metadata.create_all(engine)


def get_session() -> Generator[Session, None, None]:
    with Session(engine) as session:
        yield session
