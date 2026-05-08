# Integrador 4 — Backend FastAPI

## Setup

```bash
python -m venv .venv
source .venv/bin/activate         # macOS / Linux
.venv\Scripts\activate            # Windows

# 2) Instalar dependencias
pip install -r requirements.txt

# 3) Configurar la base de datos en .env
# DATABASE_URL=postgresql+psycopg://postgres:admin@localhost:5432/integrador4_db

# 4) Ejecutar el servidor 
python -m fastapi dev app/main.py
```

La API queda expuesta en `http://127.0.0.1:8000` y la documentación interactiva
en `http://127.0.0.1:8000/docs`.

## CORS

`main.py` permite peticiones desde `http://localhost:5173` (frontend Vite).

## Pruebas con REST Client

Ver `tests/test_api.http` para ejemplos de cada endpoint.
