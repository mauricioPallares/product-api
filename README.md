# Product API Monorepo

Este proyecto es un monorepo construido con [NestJS](https://nestjs.com/) que demuestra la implementación de arquitecturas orientadas a servicios utilizando **GraphQL** y **gRPC**. Ambos servicios comparten lógica de negocio y acceso a datos a través de una librería compartida.

## Estructura del Proyecto

El repositorio está organizado utilizando los espacios de trabajo (workspaces) de NestJS:

- **apps/**: Contiene las aplicaciones ejecutables.
  - `graphql-service`: API Pública que expone un esquema GraphQL para clientes (Web/Mobile).
  - `grpc-service`: Microservicio optimizado para comunicación de alto rendimiento interna usando gRPC (Protocol Buffers).
- **libs/**: Contiene librerías compartidas.
  - `database`: Módulo centralizado que gestiona la conexión a la base de datos (SQLite/TypeORM) y las entidades (como `Producto`).

## Requisitos Previos

Asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 16 o superior)
- [npm](https://www.npmjs.com/)

**Nota:** Este proyecto utiliza SQLite por defecto para facilitar el desarrollo, por lo que no requieres instalar un motor de base de datos externo inicialmente.

## Instalación

1.  Clona el repositorio:
    ```bash
    git clone https://github.com/mauricioPallares/product-api.git
    cd product-api
    ```

2.  Instala las dependencias del monorepo:
    ```bash
    npm install
    ```

## Configuración

El proyecto utiliza variables de entorno. Puedes crear un archivo `.env` o `.env.development` en la raíz del proyecto si deseas sobrescribir las configuraciones predeterminadas.

El módulo de base de datos (`libs/database`) está configurado para usar SQLite por defecto, creando un archivo `data/poli.sqlite` automáticamente.

## Ejecución

Puedes ejecutar cada servicio de manera independiente desde la raíz del monorepo:

### 1. Iniciar el Servicio GraphQL
```bash
npm run start:dev graphql-service
```
- **URL**: `http://localhost:3000/graphql`
- **Playground**: Disponible en la misma URL para probar queries y mutaciones interactivamente.

### 2. Iniciar el Servicio gRPC
```bash
npm run start:dev grpc-service
```
- **URL**: `0.0.0.0:5100`
- Este servicio espera conexiones gRPC. Puedes usar herramientas como [Postman](https://www.postman.com/) (con soporte gRPC) o [BloomRPC](https://github.com/bloomrpc/bloomrpc) para probarlo. Necesitarás cargar el archivo `apps/grpc-service/src/product/product.proto`.

## Uso y Pruebas

### GraphQL (Playground)
Abre tu navegador en `http://localhost:3000/graphql` y prueba la siguiente query:

```graphql
query {
  productos {
    id
    nombre
    precio
  }
}
```

O crea un producto:
```graphql
mutation {
  createProducto(createProductoInput: {
    nombre: "Nuevo Producto",
    descripcion: "Descripción demo",
    precio: 100.50
  }) {
    id
    nombre
  }
}
```

### gRPC
Para probar el servicio gRPC:
1. Abre Postman o tu cliente gRPC favorito.
2. Importa la definición del servicio desde: `apps/grpc-service/src/product/product.proto`.
3. Conecta a `0.0.0.0:5100`.
4. Invoca el método `FindAll` o `CreateProduct`.

## Desarrollo y Extensión

Si deseas agregar una nueva librería compartida:
```bash
nest g library mi-libreria
```

Si deseas agregar una nueva aplicación:
```bash
nest g app mi-app
```
