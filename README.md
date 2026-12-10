# BiblioTec

Aplicación web fullstack para la biblioteca de una escuela. Centraliza el catálogo de libros
y los préstamos: registra quién tiene cada libro, descuenta y repone los ejemplares
disponibles de forma automática y detecta las devoluciones atrasadas.

Proyecto del tercer parcial de **Desarrollo de Aplicaciones Web** — Ing. Informática 7.º semestre.

## Integrantes

| Integrante | Número de control | Partes principales |
|---|---|---|
| Jorge Luis Almendariz | _(pendiente)_ | Estructura del backend, categorías, libros (filtros y paginación), seed, catálogo y detalle en React |
| Alfonso | _(pendiente)_ | Usuarios, registro e inicio de sesión (bcrypt + JWT), rutas protegidas, Navbar, gestión de usuarios |
| Brenda Alvarado Herrera | _(pendiente)_ | Préstamos y devoluciones, reglas de negocio, base del frontend, componentes reutilizables, categorías y préstamos en React |

## Tecnologías

- **Backend:** Node.js, Express 5, MongoDB con Mongoose, Joi, bcryptjs, JSON Web Tokens, CORS
- **Frontend:** React 19 con Vite, React Router

## Estructura

```
bibliotec/
├── backend/
│   ├── config/         # conexión a MongoDB
│   ├── controllers/    # reciben la petición y responden
│   ├── middlewares/    # errores, logger, validación Joi, autenticación
│   ├── models/         # Category, Book, User, Loan
│   ├── routes/         # rutas bajo /api/v1
│   ├── schemas/        # esquemas Joi de entrada
│   ├── scripts/        # datos semilla (npm run seed)
│   ├── services/       # lógica y reglas de negocio
│   └── utils/
└── frontend/
    └── src/
        ├── adapters/   # convierten los datos de la API al formato de la UI
        ├── components/ # componentes reutilizables
        ├── context/    # sesión (AuthContext)
        ├── hooks/
        ├── pages/      # vistas
        ├── services/   # llamadas a la API (ningún componente usa fetch)
        └── utils/
```

## Requisitos

- Node.js 20 o superior
- Una base de datos de MongoDB (MongoDB Atlas o local)

## Instalación y ejecución

### 1. Clonar

```bash
git clone https://github.com/USUARIO/bibliotec.git
cd bibliotec
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env      # en Windows: copy .env.example .env
```

Edita `backend/.env`:

| Variable | Descripción |
|---|---|
| `PORT` | Puerto de la API (por defecto 3000) |
| `MONGODB_URI` | Cadena de conexión de MongoDB |
| `JWT_SECRET` | Texto secreto para firmar los tokens |
| `JWT_EXPIRES_IN` | Duración de la sesión, por ejemplo `8h` |
| `CORS_ORIGIN` | URL del frontend, por defecto `http://localhost:5173` |

Carga los datos de prueba y levanta la API:

```bash
npm run seed     # borra y carga 6 categorías, 20 libros, 4 usuarios y 8 préstamos
npm run dev      # API en http://localhost:3000
```

### 3. Frontend (en otra terminal)

```bash
cd frontend
npm install
cp .env.example .env      # en Windows: copy .env.example .env
npm run dev               # http://localhost:5173
```

`VITE_API_URL` apunta a la API (`http://localhost:3000/api/v1`).

### Usuarios de prueba (después de `npm run seed`)

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@bibliotec.com | Admin123 |
| Lector | laura@bibliotec.com | Lector123 |

## API (resumen)

Todas las rutas están bajo `/api/v1`. Las marcadas con 🔒 requieren `Authorization: Bearer <token>` (401 sin sesión) y las marcadas con 👑 requieren rol administrador.

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/register` | Registro (409 si el correo existe) |
| POST | `/auth/login` | Inicio de sesión, regresa el token |
| GET | `/auth/me` 🔒 | Usuario de la sesión |
| GET | `/books?search=&category=&available=&page=&limit=` | Catálogo con filtros y paginación |
| GET | `/books/:id` | Detalle con su categoría |
| GET | `/books/:id/loans` 🔒 | Historial de préstamos del libro |
| POST / PATCH / DELETE | `/books`, `/books/:id` 🔒 | Crear, editar, eliminar (409 si tiene préstamos activos) |
| GET | `/categories`, `/categories/:id` | Categorías |
| POST / PATCH / DELETE | `/categories`, `/categories/:id` 🔒 | Crear, editar, eliminar (409 si tiene libros) |
| GET | `/users` 🔒 | Lista de usuarios |
| GET / POST / PATCH / DELETE | `/users/:id`, `/users` 🔒👑 | Gestión de usuarios (409 si tiene préstamos activos) |
| GET | `/loans?status=&user=&book=&page=&limit=` 🔒 | Préstamos (status: activo, vencido, devuelto) |
| POST | `/loans` 🔒 | Registra un préstamo y descuenta un ejemplar (409 sin ejemplares, 404 libro/usuario inexistente) |
| PATCH | `/loans/:id` 🔒 | Cambia la fecha límite |
| PATCH | `/loans/:id/return` 🔒 | Registra la devolución y repone el ejemplar (409 si ya estaba devuelto) |
| DELETE | `/loans/:id` 🔒 | Elimina el préstamo |

Códigos usados: 200, 201, 400, 401, 403, 404, 409 y 500, siempre con respuesta JSON `{ "message": "..." }`.
