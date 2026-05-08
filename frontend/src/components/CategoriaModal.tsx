import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { Categoria, CategoriaInput } from '../types/categoria'

interface CategoriaModalProps {
  isOpen: boolean
  categoriaSeleccionada: Categoria | null
  onClose: () => void
  onSubmit: (data: CategoriaInput) => void
}

const CategoriaModal = ({
  isOpen,
  categoriaSeleccionada,
  onClose,
  onSubmit,
}: CategoriaModalProps) => {
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [imagenUrl, setImagenUrl] = useState('')
  const [parentId, setParentId] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (categoriaSeleccionada) {
      setNombre(categoriaSeleccionada.nombre)
      setDescripcion(categoriaSeleccionada.descripcion ?? '')
      setImagenUrl(categoriaSeleccionada.imagen_url ?? '')
      setParentId(
        categoriaSeleccionada.parent_id !== null
          ? String(categoriaSeleccionada.parent_id)
          : '',
      )
      setError('')
      return
    }

    setNombre('')
    setDescripcion('')
    setImagenUrl('')
    setParentId('')
    setError('')
  }, [categoriaSeleccionada, isOpen])

  if (!isOpen) return null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nombreTrim = nombre.trim()
    if (!nombreTrim) {
      setError('El nombre es obligatorio.')
      return
    }

    let parentIdValue: number | null = null
    if (parentId.trim() !== '') {
      const parsed = Number.parseInt(parentId.trim(), 10)
      if (Number.isNaN(parsed) || parsed <= 0) {
        setError('El parent_id debe ser un número entero positivo.')
        return
      }
      parentIdValue = parsed
    }

    setError('')
    onSubmit({
      nombre: nombreTrim,
      descripcion: descripcion.trim() === '' ? null : descripcion.trim(),
      imagen_url: imagenUrl.trim() === '' ? null : imagenUrl.trim(),
      parent_id: parentIdValue,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-slate-900">
          {categoriaSeleccionada ? 'Editar Categoría' : 'Nueva Categoría'}
        </h2>

        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="nombre">
              Nombre
            </label>
            <input
              id="nombre"
              type="text"
              value={nombre}
              onChange={(event) => setNombre(event.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="descripcion"
            >
              Descripción
            </label>
            <textarea
              id="descripcion"
              value={descripcion}
              onChange={(event) => setDescripcion(event.target.value)}
              className="min-h-24 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="imagen_url"
            >
              URL de imagen (opcional)
            </label>
            <input
              id="imagen_url"
              type="url"
              value={imagenUrl}
              onChange={(event) => setImagenUrl(event.target.value)}
              placeholder="https://..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="parent_id"
            >
              ID de categoría padre (opcional)
            </label>
            <input
              id="parent_id"
              type="number"
              min={1}
              value={parentId}
              onChange={(event) => setParentId(event.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CategoriaModal
