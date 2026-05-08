# Integrador 4 — Frontend React + TypeScript

Frontend Vite + React + TypeScript + Tailwind CSS + React Router.
Consume la API FastAPI mediante `fetch` nativo y `useState` / `useEffect`.

## Estructura

```
src/
├── api/
│   └── config.ts           # API_BASE_URL
├── components/
│   ├── Navbar.tsx          # Links a /categorias y /productos
│   ├── CategoriaCard.tsx
│   ├── CategoriaList.tsx
│   ├── CategoriaModal.tsx
│   ├── ProductoCard.tsx
│   ├── ProductoList.tsx
│   └── ProductoModal.tsx
├── pages/
│   ├── CategoriasPage.tsx  # Toda la lógica de Categorías
│   └── ProductsPage.tsx    # Toda la lógica de Productos
├── types/
│   ├── categoria.ts
│   ├── producto.ts
│   └── response.ts
├── App.tsx                 # Solo rutas + Navbar (sin lógica de negocio)
├── main.tsx                # Bootstrap + BrowserRouter
└── index.css               # Tailwind base
```

## Setup

```bash
# Instalar dependencias
npm install
# o
pnpm install

# Iniciar el servidor de desarrollo
npm run dev
```

La aplicación queda expuesta en `http://localhost:5173`.

## Rutas

- `/` redirige a `/categorias`
- `/categorias` → `CategoriasPage` (CRUD de categorías)
- `/productos` → `ProductsPage` (CRUD de productos)

## Backend

Asegurate de tener el backend FastAPI corriendo en `http://localhost:8000`
antes de iniciar el frontend.
