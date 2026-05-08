import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { Producto, ProductoInput } from '../types/producto'

interface ProductoModalProps {
  isOpen: boolean
  productoSeleccionado: Producto | null
  onClose: () => void
  onSubmit: (data: ProductoInput) => void
}

const ProductoModal = ({
  isOpen,
  productoSeleccionado,
  onClose,
  onSubmit,
}: ProductoModalProps) => {
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [precioBase, setPrecioBase] = useState('')
  const [imagenes, setImagenes] = useState('')
  const [stockCantidad, setStockCantidad] = useState('0')
  const [disponible, setDisponible] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (productoSeleccionado) {
      setNombre(productoSeleccionado.nombre)
      setDescripcion(productoSeleccionado.descripcion ?? '')
      setPrecioBase(productoSeleccionado.precio_base)
      setImagenes(productoSeleccionado.imagenes_url.join('\n'))
      setStockCantidad(String(productoSeleccionado.stock_cantidad))
      setDisponible(productoSeleccionado.disponible)
      setError('')
      return
    }

    setNombre('')
    setDescripcion('')
    setPrecioBase('')
    setImagenes('')
    setStockCantidad('0')
    setDisponible(true)
    setError('')
  }, [productoSeleccionado, isOpen])

  if (!isOpen) return null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nombreTrim = nombre.trim()
    const precioTrim = precioBase.trim()

    if (!nombreTrim || !precioTrim) {
      setError('Nombre y precio base son obligatorios.')
      return
    }

    const precioNumber = Number.parseFloat(precioTrim)
    if (Number.isNaN(precioNumber) || precioNumber < 0) {
      setError('El precio base debe ser un número mayor o igual a 0.')
      return
    }

    const stockNumber = Number.parseInt(stockCantidad, 10)
    if (Number.isNaN(stockNumber) || stockNumber < 0) {
      setError('El stock debe ser un entero mayor o igual a 0.')
      return
    }

    const imagenesArray = imagenes
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0)

    setError('')
    onSubmit({
      nombre: nombreTrim,
      descripcion: descripcion.trim() === '' ? null : descripcion.trim(),
      precio_base: precioTrim,
      imagenes_url: imagenesArray,
      stock_cantidad: stockNumber,
      disponible,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-slate-900">
          {productoSeleccionado ? 'Editar Producto' : 'Nuevo Producto'}
        </h2>

        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="p-nombre">
              Nombre
            </label>
            <input
              id="p-nombre"
              type="text"
              value={nombre}
              onChange={(event) => setNombre(event.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="p-descripcion"
            >
              Descripción
            </label>
            <textarea
              id="p-descripcion"
              value={descripcion}
              onChange={(event) => setDescripcion(event.target.value)}
              className="min-h-20 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="mb-1 block text-sm font-medium text-slate-700"
                htmlFor="p-precio"
              >
                Precio base
              </label>
              <input
                id="p-precio"
                type="text"
                inputMode="decimal"
                value={precioBase}
                onChange={(event) => setPrecioBase(event.target.value)}
                placeholder="0.00"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
              />
            </div>

            <div>
              <label
                className="mb-1 block text-sm font-medium text-slate-700"
                htmlFor="p-stock"
              >
                Stock
              </label>
              <input
                id="p-stock"
                type="number"
                min={0}
                value={stockCantidad}
                onChange={(event) => setStockCantidad(event.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
              />
            </div>
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700"
              htmlFor="p-imagenes"
            >
              Imágenes (una URL por línea)
            </label>
            <textarea
              id="p-imagenes"
              value={imagenes}
              onChange={(event) => setImagenes(event.target.value)}
              placeholder="https://example.com/foto-1.png"
              className="min-h-20 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none ring-blue-500 focus:ring-2"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={disponible}
              onChange={(event) => setDisponible(event.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            Disponible para la venta
          </label>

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

export default ProductoModal
