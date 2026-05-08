export interface Categoria {
  id: number
  nombre: string
  descripcion: string | null
  imagen_url: string | null
  parent_id: number | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface CategoriaInput {
  nombre: string
  descripcion: string | null
  imagen_url: string | null
  parent_id: number | null
}
