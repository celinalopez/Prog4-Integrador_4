import type { Producto } from '../types/producto'
import ProductoCard from './ProductoCard'

interface ProductoListProps {
  productos: Producto[]
  onEdit: (producto: Producto) => void
  onDelete: (id: number) => void
}

const ProductoList = ({ productos, onEdit, onDelete }: ProductoListProps) => {
  if (productos.length === 0) {
    return (
      <section className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
        No hay productos cargados.
      </section>
    )
  }

  return (
    <section className="space-y-3">
      {productos.map((producto) => (
        <ProductoCard
          key={producto.id}
          producto={producto}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  )
}

export default ProductoList
