import type { Producto } from '../types/producto'

interface ProductoCardProps {
  producto: Producto
  onEdit: (producto: Producto) => void
  onDelete: (id: number) => void
}

const ProductoCard = ({ producto, onEdit, onDelete }: ProductoCardProps) => {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-base font-semibold text-slate-900">
              {producto.nombre}
            </h3>
            {!producto.disponible && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                No disponible
              </span>
            )}
            {producto.disponible && producto.stock_cantidad === 0 && (
              <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
                Sin stock
              </span>
            )}
          </div>
          {producto.descripcion && (
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {producto.descripcion}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-700">
            <span className="font-semibold text-slate-900">
              ${producto.precio_base}
            </span>
            <span>Stock: {producto.stock_cantidad}</span>
          </div>
        </div>

        <div className="flex shrink-0 gap-2 sm:pl-4">
          <button
            type="button"
            onClick={() => onEdit(producto)}
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Editar
          </button>
          <button
            type="button"
            onClick={() => onDelete(producto.id)}
            className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
          >
            Eliminar
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductoCard
