# TP Integrador de React 4 — TUPaD

Aplicación Full Stack que implementa el dominio **Catálogo de Productos** del
modelo `food_store_erd_v5`.

- **Backend** — FastAPI + SQLModel + PostgreSQL.
- **Frontend** — React 19 + TypeScript + Vite + Tailwind CSS + React Router.
- **Comunicación** — `fetch` nativo desde el frontend al backend.

## Estructura

```
Integrador_4/
├── backend/                # API FastAPI (Models–Schemas–Service–Router)
│   ├── app/
│   │   ├── core/           # database.py, response.py
│   │   ├── categoria/      # CRUD de Categoría con auto-referencia
│   │   ├── producto/       # CRUD de Producto
│   │   ├── ingrediente/    # CRUD de Ingrediente
│   │   ├── producto_categoria/    # Relación N:M (es_principal)
│   │   ├── producto_ingrediente/  # Relación N:M (es_removible)
│   │   └── main.py         # FastAPI + CORS
│   ├── tests/
│   │   └── test_api.http   # REST Client con todos los endpoints
│   ├── requirements.txt
│   ├── .env
│   └── README.md
└── frontend/               # SPA React + TypeScript
    ├── src/
    │   ├── api/config.ts
    │   ├── components/     # Componentes funcionales puros (sin hooks de negocio)
    │   ├── pages/          # CategoriasPage, ProductsPage (toda la lógica)
    │   ├── types/          # Categoria, Producto, StandardResponse
    │   ├── App.tsx         # Solo rutas + Navbar
    │   └── main.tsx
    ├── package.json
    └── README.md
```

## Cómo ejecutar

### 1. Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # macOS / Linux
pip install -r requirements.txt
python -m fastapi dev app/main.py
```

API disponible en `http://localhost:8000` y documentación en `/docs`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App disponible en `http://localhost:5173`.

## Funcionalidades

- **CRUD Categorías — Frontend.** Listar, crear, editar y eliminar (soft delete)
  desde la UI. Modal controlado con `useState`. Carga inicial con `useEffect`.
- **CRUD Categorías — Backend.** `GET /categorias`, `POST`, `PUT/{id}`,
  `DELETE/{id}` con validación Pydantic.
- **CRUD Productos — Frontend.** Análogo al de categorías, con stock y badge
  de "Sin stock" cuando aplica.
- **CRUD Productos — Backend.** Endpoints REST documentados en `tests/test_api.http`.
- **CRUD Ingredientes — Backend.** Demostrado por REST Client.
- **Relaciones N:M.** `ProductoCategoria` y `ProductoIngrediente` con sus flags.
- **Auditoría.** Campos `created_at`, `updated_at`, `deleted_at` en las tablas
  principales (soft delete en `Categoria` y `Producto`).
- **Respuestas estandarizadas.** Todos los endpoints devuelven
  `{ success, message, data }`.
- **CORS** habilitado para `http://localhost:5173`.
- **Routing.** `/` → `/categorias`, además `/productos`. Navbar con `NavLink`.

## Modalidad de entrega

Eliminar `node_modules/` y `.venv/` antes de comprimir.

```bash
# Frontend
cd frontend && rm -rf node_modules dist && cd ..
zip -r frontend.zip frontend

# Backend
cd backend && rm -rf .venv __pycache__ && cd ..
zip -r backend.zip backend
```
