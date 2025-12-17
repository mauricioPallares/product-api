# Product API

Este es un API RESTful construido con [NestJS](https://nestjs.com/) para la gestión de productos. Proporciona endpoints para crear, leer, actualizar y eliminar (CRUD) productos en una base de datos PostgreSQL.

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 16 o superior recomendada)
- [npm](https://www.npmjs.com/) (normalmente viene con Node.js)
- [PostgreSQL](https://www.postgresql.org/) (una instancia local o remota)

## Instalación

1.  Clona el repositorio:
    ```bash
    git clone https://github.com/mauricioPallares/product-api.git
    cd product-api
    ```

2.  Instala las dependencias:
    ```bash
    npm install
    ```

## Configuración

La aplicación utiliza variables de entorno para la configuración de la base de datos. Debes crear un archivo `.env.development` en la raíz del proyecto.

Puedes usar el archivo de ejemplo proporcionado como base:

```bash
cp .env.example .env.development
```

Edita `.env.development` con las credenciales de tu base de datos:

| Variable      | Descripción                                      | Valor por defecto |
| :------------ | :----------------------------------------------- | :---------------- |
| `DB_HOST`     | Host de la base de datos                         | `localhost`       |
| `DB_PORT`     | Puerto de la base de datos                       | `5432`            |
| `DB_USERNAME` | Usuario de la base de datos                      | `postgres`        |
| `DB_PASSWORD` | Contraseña del usuario                           | `secret`          |
| `DB_NAME`     | Nombre de la base de datos                       | `productos_db`    |
| `DB_SSL`      | Habilitar conexión SSL (útil para producción/AWS)| `false`           |

**Nota:** La aplicación intentará crear la base de datos si no existe al iniciar.

## Ejecución

Para iniciar la aplicación en modo desarrollo (con recarga automática):

```bash
npm run start:dev
```

La aplicación estará disponible en `http://localhost:3000`.

## Documentación del API

La API expone el recurso `producto`.

### Endpoints

| Método | Ruta | Descripción | Cuerpo (JSON) |
| :--- | :--- | :--- | :--- |
| **POST** | `/producto` | Crear un nuevo producto | `{ "nombre": "...", "precio": 100, ... }` |
| **GET** | `/producto` | Obtener todos los productos | N/A |
| **GET** | `/producto/:id` | Obtener un producto por ID | N/A |
| **PATCH** | `/producto/:id` | Actualizar un producto | `{ "precio": 150 }` (parcial) |
| **DELETE** | `/producto/:id` | Eliminar un producto | N/A |

### Ejemplo de Objeto Producto

```json
{
  "id": 1,
  "nombre": "Laptop Gamer",
  "descripcion": "Laptop de alto rendimiento",
  "precio": 1500.00,
  "stock": 10
}
```

## Estructura del Proyecto

- `src/app.module.ts`: Módulo principal y configuración de TypeORM.
- `src/producto/`: Módulo, controlador y servicio para la lógica de productos.
- `src/db-setup.ts`: Script de utilidad para la creación inicial de la BD.
