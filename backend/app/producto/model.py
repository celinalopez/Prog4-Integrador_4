from datetime import datetime, timezone
from decimal import Decimal
from typing import List, Optional

from sqlalchemy import Column, JSON
from sqlmodel import Field, SQLModel


class Producto(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(index=True, max_length=150)
    descripcion: Optional[str] = Field(default=None)
    precio_base: Decimal = Field(default=Decimal("0.00"), max_digits=10, decimal_places=2)
    imagenes_url: List[str] = Field(default_factory=list, sa_column=Column(JSON))
    stock_cantidad: int = Field(default=0, ge=0)
    disponible: bool = Field(default=True)

    # Auditoría
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    deleted_at: Optional[datetime] = Field(default=None)
