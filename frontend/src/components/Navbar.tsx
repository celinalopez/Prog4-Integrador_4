import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
        <span className="text-sm font-semibold text-slate-700">
          TP Integrador 4 — Catálogo de Productos
        </span>

        <div className="flex items-center gap-2">
          <NavLink to="/categorias" className={linkClass}>
            Categorías
          </NavLink>
          <NavLink to="/productos" className={linkClass}>
            Productos
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
