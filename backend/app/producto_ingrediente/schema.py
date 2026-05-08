from pydantic import BaseModel, ConfigDict


class ProductoIngredienteBase(BaseModel):
    producto_id: int
    ingrediente_id: int
    es_removible: bool = False


class ProductoIngredienteCreate(ProductoIngredienteBase):
    pass


class ProductoIngredienteUpdate(BaseModel):
    es_removible: bool


class ProductoIngredienteRead(ProductoIngredienteBase):
    model_config = ConfigDict(from_attributes=True)
