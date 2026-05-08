import { apiRequest } from './client'
import type { Categoria, CategoriaInput } from '../types/categoria'

export const listCategorias = () =>
  apiRequest<Categoria[]>('/categorias/')

export const createCategoria = (data: CategoriaInput) =>
  apiRequest<Categoria>('/categorias/', { method: 'POST', body: data })

export const updateCategoria = (id: number, data: CategoriaInput) =>
  apiRequest<Categoria>(`/categorias/${id}`, { method: 'PUT', body: data })

export const deleteCategoria = (id: number) =>
  apiRequest<null>(`/categorias/${id}`, { method: 'DELETE' })
