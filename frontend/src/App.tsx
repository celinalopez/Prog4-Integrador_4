import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import CategoriasPage from './pages/CategoriasPage'
import ProductsPage from './pages/ProductsPage'

const App = () => {
  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/categorias" replace />} />
        <Route path="/categorias" element={<CategoriasPage />} />
        <Route path="/productos" element={<ProductsPage />} />
        <Route path="*" element={<Navigate to="/categorias" replace />} />
      </Routes>
    </div>
  )
}

export default App
