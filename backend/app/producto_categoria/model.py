from datetime import datetime, timezone

from sqlmodel import Field, SQLModel


class ProductoCategoria(SQLModel, table=True):
    producto_id: int = Field(primary_key=True, foreign_key="producto.id")
    categoria_id: int = Field(primary_key=True, foreign_key="categoria.id")
    es_principal: bool = Field(default=False)

    # Auditoría
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
