import { apiRequest } from './client'
import type { Producto, ProductoInput } from '../types/producto'

export const listProductos = () =>
  apiRequest<Producto[]>('/productos/')

export const createProducto = (data: ProductoInput) =>
  apiRequest<Producto>('/productos/', { method: 'POST', body: data })

export const updateProducto = (id: number, data: ProductoInput) =>
  apiRequest<Producto>(`/productos/${id}`, { method: 'PUT', body: data })

export const deleteProducto = (id: number) =>
  apiRequest<null>(`/productos/${id}`, { method: 'DELETE' })
