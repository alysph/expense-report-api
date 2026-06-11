# Expense Report API

REST API para registro y reporte de gastos, desarrollada con Node.js, Express y PostgreSQL. Containerizada con Docker y Docker Compose.

## Tecnologías

- Node.js 20
- Express
- PostgreSQL 16
- Docker y Docker Compose

## Estructura del proyecto

```
expense-report-api/
├── src/
│   ├── controllers/
│   │   └── expenseController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validate.js
│   ├── db.js
│   ├── index.js
│   └── routes.js
├── .env
├── .gitignore
├── docker-compose.yml
├── docker-compose.dev.yml
├── Dockerfile
├── init.sql
└── nodemon.json
```

## Requisitos

- Docker Desktop

## Instalación y uso

1. Clona el repositorio
2. Crea un archivo `.env` en la raíz con las siguientes variables:

```
POSTGRES_USER=admin
POSTGRES_PASSWORD=admin123
POSTGRES_DB=expense_db
POSTGRES_HOST=db
POSTGRES_PORT=5432
PORT=3000
```

3. Levanta los contenedores:

```bash
# Producción
docker compose up --build

# Desarrollo (con hot reload)
docker compose -f docker-compose.dev.yml up --build
```

La API estará disponible en `http://localhost:3000`.

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/expenses | Listar gastos. Filtros opcionales: `category`, `from`, `to` |
| GET | /api/expenses/:id | Obtener un gasto por ID |
| GET | /api/expenses/summary/by-category | Resumen de gastos agrupado por categoría |
| POST | /api/expenses | Crear un gasto |
| PUT | /api/expenses/:id | Actualizar un gasto |
| DELETE | /api/expenses/:id | Eliminar un gasto |

## Ejemplo de uso

Crear un gasto:

```bash
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"amount": 15000, "category": "Transporte", "description": "Bip recarga", "date": "2026-06-11"}'
```

Obtener resumen por categoría:

```bash
curl http://localhost:3000/api/expenses/summary/by-category
```
