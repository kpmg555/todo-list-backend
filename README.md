# Todo List — Backend API

Backend REST para la aplicación Todo List App. Construido con Node.js, Express, Prisma y PostgreSQL.

## Tecnologías

- **Runtime:** Node.js 18+
- **Framework:** Express 4
- **ORM:** Prisma 5 + PostgreSQL
- **Auth:** Firebase Admin SDK + JWT
- **Validación:** express-validator

## Requisitos previos

- Node.js 18+
- PostgreSQL (local o Railway/Render)
- Proyecto en Firebase con Authentication habilitado

## Instalación

```bash
npm install
npx prisma generate
```

## Variables de entorno

Copia `.env.example` a `.env` y completa los valores:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
JWT_SECRET="secreto_muy_seguro"
JWT_EXPIRES_IN="7d"
FIREBASE_PROJECT_ID="tu-proyecto-id"
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk-xxxx@tu-proyecto.iam.gserviceaccount.com"
PORT=3000
NODE_ENV=development
```

### Obtener credenciales de Firebase Admin

1. Firebase Console → Proyecto → Configuración → Cuentas de servicio
2. Generar nueva clave privada → descarga el JSON
3. Copiar `project_id`, `private_key` y `client_email` al `.env`

## Ejecutar el proyecto

```bash
# Aplicar migraciones a la base de datos
npx prisma db push

# Modo desarrollo
npm run dev

# Producción
npm start
```

## Endpoints

### Auth
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/firebase-login` | Login con Firebase idToken → devuelve JWT |
| GET | `/api/auth/me` | Datos del usuario autenticado |

### Listas
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/lists` | Obtener todas las listas |
| POST | `/api/lists` | Crear lista |
| GET | `/api/lists/:id` | Detalle de lista (con tareas) |
| PUT | `/api/lists/:id` | Actualizar lista |
| DELETE | `/api/lists/:id` | Eliminar lista |

### Tareas
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/lists/:listId/tasks` | Tareas de una lista |
| POST | `/api/lists/:listId/tasks` | Crear tarea en lista |
| GET | `/api/tasks/:id` | Detalle de tarea |
| PUT | `/api/tasks/:id` | Actualizar tarea |
| PATCH | `/api/tasks/:id/toggle` | Marcar completada/pendiente |
| DELETE | `/api/tasks/:id` | Eliminar tarea |

### Búsqueda
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/search?q=texto` | Buscar en listas y tareas |

## Flujo de autenticación

```
[Expo App]
  1. Usuario hace login con Firebase (email/password)
  2. Firebase devuelve idToken
  3. POST /api/auth/firebase-login  { idToken }
  4. Backend verifica con Firebase Admin SDK
  5. Backend crea/actualiza usuario en DB
  6. Backend devuelve JWT propio
  7. Expo guarda JWT → todas las requests llevan Bearer <token>
```

## Deploy en Railway

1. Crear proyecto en [Railway](https://railway.app)
2. Add Service → PostgreSQL (copia la `DATABASE_URL`)
3. Add Service → GitHub repo de este backend
4. En Variables, agregar todas las del `.env`
5. Railway detecta automáticamente `npm start`
6. En Settings → Domains → Generate domain

## Deploy en Render

1. New Web Service → conectar repositorio
2. Build Command: `npm install && npx prisma generate && npx prisma db push`
3. Start Command: `npm start`
4. Agregar variables de entorno en el dashboard
5. Crear PostgreSQL database en Render y conectar la `DATABASE_URL`
