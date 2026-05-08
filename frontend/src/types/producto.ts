export interface Producto {
  id: number
  nombre: string
  descripcion: string | null
  precio_base: string
  imagenes_url: string[]
  stock_cantidad: number
  disponible: boolean
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface ProductoInput {
  nombre: string
  descripcion: string | null
  precio_base: string
  imagenes_url: string[]
  stock_cantidad: number
  disponible: boolean
}
