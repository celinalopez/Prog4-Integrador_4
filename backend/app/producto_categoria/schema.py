from datetime import datetime

from pydantic import BaseModel, ConfigDict


class ProductoCategoriaBase(BaseModel):
    producto_id: int
    categoria_id: int
    es_principal: bool = False


class ProductoCategoriaCreate(ProductoCategoriaBase):
    pass


class ProductoCategoriaUpdate(BaseModel):
    es_principal: bool


class ProductoCategoriaRead(ProductoCategoriaBase):
    model_config = ConfigDict(from_attributes=True)

    created_at: datetime
