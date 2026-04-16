# DataFlow — Gestor Full Stack de Proyectos de Data Engineering

Aplicación web Full Stack completa para gestionar proyectos y tareas de Data Engineering. Backend con FastAPI y PostgreSQL, frontend con React. Arquitectura real de producción con comunicación REST entre capas.

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | React 18 + Vite |
| Backend | FastAPI + Python |
| Base de datos | PostgreSQL 15 |
| ORM | SQLAlchemy |
| Validación | Pydantic |
| Infraestructura | Docker Compose |
| HTTP Client | Axios |

## Arquitectura
React (5174) → Axios → FastAPI (8000) → SQLAlchemy → PostgreSQL (5435)

## Funcionalidades

**Tareas:**
- ✅ Crear tareas con título, prioridad y tecnología
- ✅ Marcar como completadas / reabrir
- ✅ Eliminar tareas
- ✅ Filtrar por estado (todas / pendientes / completadas)
- ✅ Contador en tiempo real

**Proyectos:**
- ✅ Crear proyectos con nombre, descripción y tecnología
- ✅ Eliminar proyectos
- ✅ Fecha de creación automática

## Endpoints API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /tareas | Listar tareas |
| POST | /tareas | Crear tarea |
| PUT | /tareas/{id} | Actualizar tarea |
| DELETE | /tareas/{id} | Eliminar tarea |
| GET | /proyectos | Listar proyectos |
| POST | /proyectos | Crear proyecto |
| DELETE | /proyectos/{id} | Eliminar proyecto |

## Estructura

fullstack-app/
├── backend/
│   ├── init.py
│   ├── main.py          # FastAPI + CORS
│   ├── database.py      # Conexión PostgreSQL
│   ├── models.py        # Tablas SQLAlchemy
│   ├── schemas.py       # Validación Pydantic
│   └── routes.py        # Endpoints CRUD
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Tareas.jsx
│       │   └── Proyectos.jsx
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
└── docker-compose.yml

## Cómo ejecutar

**1. Levantar PostgreSQL:**
```bash
docker compose up -d
```

**2. Arrancar backend:**
```bash
uvicorn backend.main:app --reload --port 8000
```

**3. Arrancar frontend:**
```bash
cd frontend
npm install
npm run dev
```

**4. Abrir en el navegador:**

http://localhost:5174

## Autor

**Santiago Herrera Tafur**
Ingeniero de Sistemas | Máster en Big Data — Universidad Europea de Madrid
[LinkedIn](https://www.linkedin.com/in/santiago-herrera-tafur-463887161) · [GitHub](https://github.com/santyherrera12)