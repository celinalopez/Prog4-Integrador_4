import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import ProductoList from '../components/ProductoList'
import ProductoModal from '../components/ProductoModal'
import {
  createProducto,
  deleteProducto,
  listProductos,
  updateProducto,
} from '../api/productos'
import type { Producto, ProductoInput } from '../types/producto'

const PRODUCTOS_QUERY_KEY = ['productos'] as const

const ProductsPage = () => {
  const queryClient = useQueryClient()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [productoSeleccionado, setProductoSeleccionado] =
    useState<Producto | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  // ---- Lectura: useQuery ----
  const {
    data: productos = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: PRODUCTOS_QUERY_KEY,
    queryFn: listProductos,
  })

  // ---- Mutaciones: useMutation ----
  const invalidateList = () =>
    queryClient.invalidateQueries({ queryKey: PRODUCTOS_QUERY_KEY })

  const createMutation = useMutation({
    mutationFn: (data: ProductoInput) => createProducto(data),
    onSuccess: () => {
      invalidateList()
      handleCloseModal()
    },
    onError: () => setActionError('No se pudo crear el producto.'),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: ProductoInput }) =>
      updateProducto(id, data),
    onSuccess: () => {
      invalidateList()
      handleCloseModal()
    },
    onError: () => setActionError('No se pudo actualizar el producto.'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteProducto(id),
    onSuccess: () => invalidateList(),
    onError: () => setActionError('No se pudo eliminar el producto.'),
  })

  // ---- Handlers de UI ----
  const handleOpenCreateModal = () => {
    setProductoSeleccionado(null)
    setActionError(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (producto: Producto) => {
    setProductoSeleccionado(producto)
    setActionError(null)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setProductoSeleccionado(null)
  }

  const handleSubmitProducto = (data: ProductoInput) => {
    setActionError(null)
    if (productoSeleccionado) {
      updateMutation.mutate({ id: productoSeleccionado.id, data })
      return
    }
    createMutation.mutate(data)
  }

  const handleDelete = (id: number) => {
    setActionError(null)
    deleteMutation.mutate(id)
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <section className="mx-auto w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-semibold text-slate-900">Productos</h1>
          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            + Nuevo producto
          </button>
        </header>

        {isLoading && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            Cargando productos...
          </div>
        )}

        {isError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Ocurrió un error al cargar los productos.
          </div>
        )}

        {actionError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {actionError}
          </div>
        )}

        {!isLoading && !isError && (
          <ProductoList
            productos={productos}
            onEdit={handleOpenEditModal}
            onDelete={handleDelete}
          />
        )}
      </section>

      <ProductoModal
        isOpen={isModalOpen}
        productoSeleccionado={productoSeleccionado}
        onClose={handleCloseModal}
        onSubmit={handleSubmitProducto}
      />
    </main>
  )
}

export default ProductsPage
