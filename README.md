# Proyecto Final - Backend Ecommerce

## Descripción

Aplicación backend tipo API REST desarrollada con Node.js, Express, MongoDB, Handlebars y Socket.IO.

El proyecto permite:

* Gestión de productos
* Gestión de carritos
* Renderizado de vistas con Handlebars
* Productos en tiempo real con Socket.IO
* Paginación, filtros y ordenamiento
* Persistencia de datos con MongoDB

# Tecnologías utilizadas

* Node.js
* Express
* MongoDB
* Mongoose
* Handlebars
* Socket.IO
* mongoose-paginate-v2

# Instalación

## 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
```

## 2. Instalar dependencias

```bash
npm install
```

## 3. Iniciar MongoDB

Abrir una terminal en la carpeta `bin` de MongoDB y ejecutar:

```bash
mongod
```

## 4. Ejecutar el proyecto

Modo normal:

```bash
npm run start
```

Modo desarrollo:

```bash
npm run dev
```

Servidor:

```bash
http://localhost:8080
```

---

# Estructura del proyecto

```text
src
 ├── config
 │    └── db.js
 │
 ├── controllers
 │    ├── cart.controller.js
 │    └── products.controller.js
 │
 ├── models
 │    ├── cart.model.js
 │    └── product.model.js
 │
 ├── routes
 │    ├── cart.router.js
 │    └── products.router.js
 │
 ├── views
 │    ├── home.handlebars
 │    ├── cart.handlebars
 │    ├── productDetail.handlebars
 │    └── realTimeProducts.handlebars
 │
 └── app.js
```

---

# Endpoints

## Productos

### Obtener productos

```http
GET /api/products
```

Query params disponibles:

```http
?page=1
?limit=10
?query=categoria
?sort=asc
```

### Obtener producto por ID

```http
GET /api/products/:pid
```

### Crear producto

```http
POST /api/products
```

### Actualizar producto

```http
PUT /api/products/:pid
```

### Eliminar producto

```http
DELETE /api/products/:pid
```

---

## Carritos

### Crear carrito

```http
POST /api/carts
```

### Obtener carrito por ID

```http
GET /api/carts/:cid
```

### Agregar producto al carrito

```http
POST /api/carts/:cid/products/:pid
```

### Eliminar producto del carrito

```http
DELETE /api/carts/:cid/products/:pid
```

### Vaciar carrito

```http
DELETE /api/carts/:cid
```

### Actualizar carrito completo

```http
PUT /api/carts/:cid
```

### Actualizar cantidad de producto

```http
PUT /api/carts/:cid/products/:pid
```

---

# Vistas

## Home

```text
/products
```

Muestra listado de productos con:

* Paginación
* Filtros
* Ordenamiento
* Agregar al carrito
* Ver detalle

---

## Detalle de producto

```text
/products/:pid
```

Muestra información completa del producto.

---

## Carrito

```text
/carts/:cid
```

Permite:

* Ver productos
* Modificar cantidades
* Eliminar productos
* Vaciar carrito

---

## Productos en tiempo real

```text
/realtimeproducts
```

Permite agregar y eliminar productos en tiempo real usando Socket.IO.

---

# Funcionalidades implementadas

* CRUD completo de productos
* CRUD de carritos
* Persistencia en MongoDB
* Paginación
* Filtros por categoría o status
* Ordenamiento por precio
* Handlebars
* Socket.IO
* Populate en carritos
* Validación de ObjectId
* Manejo de errores básicos

---

# Autor

Nicolás Soraiz
