import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import CategoriaList from '../components/CategoriaList'
import CategoriaModal from '../components/CategoriaModal'
import {
  createCategoria,
  deleteCategoria,
  listCategorias,
  updateCategoria,
} from '../api/categorias'
import type { Categoria, CategoriaInput } from '../types/categoria'

const CATEGORIAS_QUERY_KEY = ['categorias'] as const

const CategoriasPage = () => {
  const queryClient = useQueryClient()

  // ---- Estado local del modal ----
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [categoriaSeleccionada, setCategoriaSeleccionada] =
    useState<Categoria | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  // ---- Lectura: useQuery ----
  const {
    data: categorias = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: CATEGORIAS_QUERY_KEY,
    queryFn: listCategorias,
  })

  // ---- Mutaciones: useMutation ----
  const invalidateList = () =>
    queryClient.invalidateQueries({ queryKey: CATEGORIAS_QUERY_KEY })

  const createMutation = useMutation({
    mutationFn: (data: CategoriaInput) => createCategoria(data),
    onSuccess: () => {
      invalidateList()
      handleCloseModal()
    },
    onError: () => setActionError('No se pudo crear la categoría.'),
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CategoriaInput }) =>
      updateCategoria(id, data),
    onSuccess: () => {
      invalidateList()
      handleCloseModal()
    },
    onError: () => setActionError('No se pudo actualizar la categoría.'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteCategoria(id),
    onSuccess: () => invalidateList(),
    onError: () => setActionError('No se pudo eliminar la categoría.'),
  })

  // ---- Handlers de UI ----
  const handleOpenCreateModal = () => {
    setCategoriaSeleccionada(null)
    setActionError(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (categoria: Categoria) => {
    setCategoriaSeleccionada(categoria)
    setActionError(null)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setCategoriaSeleccionada(null)
  }

  const handleSubmitCategoria = (data: CategoriaInput) => {
    setActionError(null)
    if (categoriaSeleccionada) {
      updateMutation.mutate({ id: categoriaSeleccionada.id, data })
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
          <h1 className="text-2xl font-semibold text-slate-900">Categorías</h1>
          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            + Nueva categoría
          </button>
        </header>

        {isLoading && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            Cargando categorías...
          </div>
        )}

        {isError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Ocurrió un error al cargar las categorías.
          </div>
        )}

        {actionError && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {actionError}
          </div>
        )}

        {!isLoading && !isError && (
          <CategoriaList
            categorias={categorias}
            onEdit={handleOpenEditModal}
            onDelete={handleDelete}
          />
        )}
      </section>

      <CategoriaModal
        isOpen={isModalOpen}
        categoriaSeleccionada={categoriaSeleccionada}
        onClose={handleCloseModal}
        onSubmit={handleSubmitCategoria}
      />
    </main>
  )
}

export default CategoriasPage
