import { useEffect, useState } from 'react'
import ProductoList from '../components/ProductoList'
import ProductoModal from '../components/ProductoModal'
import { API_BASE_URL } from '../api/config'
import type { Producto, ProductoInput } from '../types/producto'
import type { StandardResponse } from '../types/response'

const ProductsPage = () => {
  const [productos, setProductos] = useState<Producto[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [productoSeleccionado, setProductoSeleccionado] =
    useState<Producto | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const cargarProductos = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_BASE_URL}/productos/`)
      if (!response.ok) {
        throw new Error('No se pudieron cargar los productos.')
      }
      const payload: StandardResponse<Producto[]> = await response.json()
      setProductos(payload.data ?? [])
    } catch {
      setError('Ocurrió un error al cargar los productos.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void cargarProductos()
  }, [])

  const handleCreate = async (data: ProductoInput) => {
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/productos/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('No se pudo crear el producto.')
      }
      await cargarProductos()
      handleCloseModal()
    } catch {
      setError('Ocurrió un error al crear el producto.')
    }
  }

  const handleUpdate = async (id: number, data: ProductoInput) => {
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/productos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('No se pudo actualizar el producto.')
      }
      await cargarProductos()
      handleCloseModal()
    } catch {
      setError('Ocurrió un error al actualizar el producto.')
    }
  }

  const handleDelete = async (id: number) => {
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/productos/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('No se pudo eliminar el producto.')
      }
      await cargarProductos()
    } catch {
      setError('Ocurrió un error al eliminar el producto.')
    }
  }

  const handleOpenCreateModal = () => {
    setProductoSeleccionado(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (producto: Producto) => {
    setProductoSeleccionado(producto)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setProductoSeleccionado(null)
  }

  const handleSubmitProducto = async (data: ProductoInput) => {
    if (productoSeleccionado) {
      await handleUpdate(productoSeleccionado.id, data)
      return
    }
    await handleCreate(data)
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

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {!isLoading && (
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
