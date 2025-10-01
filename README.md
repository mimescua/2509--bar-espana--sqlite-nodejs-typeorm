# 2509--bar-espana--sqlite-nodejs-typeorm

Evaluación técnica de backend en Node.js para una empresa de soluciones informáticas

## Bar España API (SQLite + Node.js + TypeORM)

Servicio backend construido con Express, TypeORM y better-sqlite3 (SQLite embebido). Expone endpoints para productos, categorías y un menú, e incluye documentación interactiva mediante Swagger.

### Requisitos previos

- **Node.js**: v18+ recomendado
- **Gestor de paquetes**: pnpm (recomendado) o npm/yarn

### Clonar el proyecto

```bash
git clone https://github.com/mimescua/2509--bar-espana--sqlite-nodejs-typeorm.git
cd 2509--bar-espana--sqlite-nodejs-typeorm
```

### Instalar dependencias

- Con pnpm (recomendado):

```bash
pnpm install
```

- Con npm:

```bash
npm install
```

### Configuración

La aplicación utiliza una base de datos SQLite embebida mediante `better-sqlite3`.

Variables de entorno (crea un archivo `.env` en la raíz del proyecto):

```env
# Puerto para el servidor HTTP
APP_PORT=3000

# Nombre del archivo de base de datos SQLite (opcional, por defecto db.sqlite)
DB_NAME=db.sqlite
```

- Si se omite `DB_NAME`, la base de datos se creará/usará en `db.sqlite` en la raíz del proyecto.
- TypeORM está configurado con `synchronize: true` y creará/actualizará las tablas automáticamente a partir de las entidades.

### Ejecutar la app (desarrollo, una sola terminal)

Ejecuta TypeScript directamente con ts-node y recarga automática.

```bash
pnpm run dev2
# o con npm
npm run dev2
```

### Documentación API (Swagger)

Una vez el servidor esté en ejecución, abre:

- Swagger UI: `http://localhost:<APP_PORT>/swagger`

### Rutas disponibles (URL base: `http://localhost:<APP_PORT>`)

- `GET /menu`
- `GET /categories`, `POST /categories`, `PUT /categories/:id`, `DELETE /categories/:id`
- `GET /products`, `POST /products`, `PUT /products/:id`, `DELETE /products/:id`

Nota: Los esquemas exactos de petición/respuesta están documentados en Swagger.
