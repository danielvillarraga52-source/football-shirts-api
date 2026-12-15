# Football Shirts API

API REST de un e-commerce de camisetas de fútbol, con autenticación JWT, roles, favoritos, pedidos y pagos con Stripe. Toda la API está documentada y se puede probar desde Swagger.

> **API en vivo (Swagger):** _(pega aquí https://tu-servicio.onrender.com/api-docs)_
>
> 

## Tecnologías

- **Node.js + Express 5** con **TypeScript**
- **PostgreSQL** con **TypeORM**
- **JWT** y **bcrypt** para autenticación
- **Stripe Checkout** (modo de pruebas) para los pagos
- **Swagger / OpenAPI** para la documentación

## Funcionalidades

- Registro e inicio de sesión con JWT (expira en 2 horas)
- Roles `customer` y `admin`, con rutas protegidas por rol
- Catálogo de productos y categorías (CRUD para el admin)
- Favoritos por usuario
- Pedidos con cálculo del total en el servidor
- Pasarela de pagos con Stripe y confirmación por webhook
- Descuento de stock dentro de una transacción

## Diagrama entidad-relación

```mermaid
erDiagram
    USERS ||--o{ ORDERS : realiza
    USERS ||--o{ FAVORITES : guarda
    CATEGORIES ||--o{ PRODUCTS : agrupa
    PRODUCTS ||--o{ FAVORITES : es_favorito
    ORDERS ||--|{ ORDER_ITEMS : contiene
    PRODUCTS ||--o{ ORDER_ITEMS : se_vende_en

    USERS {
        int id PK
        string name
        string lastName
        string email UK
        string password_hash
        enum role "customer | admin"
        boolean active
        timestamp created_at
    }
    CATEGORIES {
        int id PK
        string name UK
        string slug UK
    }
    PRODUCTS {
        int id PK
        int categoryId FK
        string name
        text description
        decimal price
        int stock
        string imageUrl
        boolean active
        timestamp created_at
    }
    FAVORITES {
        int user_id PK, FK
        int product_id PK, FK
        timestamp created_at
    }
    ORDERS {
        int id PK
        int user_id FK
        enum status "pending | paid | cancelled"
        int total_price
        string stripe_session_id UK
        timestamp created_at
    }
    ORDER_ITEMS {
        int id PK
        int order_id FK
        int product_id FK
        int quantity
        int unit_price
    }
```

Los precios están en pesos colombianos (COP). `unit_price` guarda el precio al momento de la compra, así un cambio posterior en el producto no altera los pedidos antiguos.

## Estructura del proyecto

```
src/
├── config/        # variables de entorno y conexión a la base de datos
├── entities/      # modelos de TypeORM
├── controllers/   # lógica de negocio
├── handlers/      # manejo de petición y respuesta HTTP
├── routes/        # definición de rutas
├── middleware/    # autenticación (JWT) y roles
├── interfaces/    # DTOs y tipos
└── docs/          # especificación de Swagger
```

## Flujo de compra

1. El usuario se registra (`POST /users/create`) e inicia sesión (`POST /users/login`) para obtener su token.
2. Crea un pedido (`POST /order/create`) enviando solo producto y cantidad. El pedido queda en estado `pending`.
3. Pide la sesión de pago (`POST /payments/checkout/{orderId}`) y abre la `url` que devuelve.
4. Paga en Stripe.
5. Stripe avisa al servidor por **webhook**. Si la firma es válida y el pago está confirmado, el pedido pasa a `paid` y se descuenta el stock.
6. El usuario consulta el resultado con `GET /order/{id}`.

## Endpoints

La referencia completa, con ejemplos y botón para probar, está en Swagger: **http://localhost:3000/api-docs**

| Grupo | Método y ruta | Acceso |
|---|---|---|
| Usuarios | `POST /users/create` | Público |
| | `POST /users/login` | Público |
| | `GET /users/profile` | Token |
| | `GET /users` | Admin |
| | `GET /users/{id}` | Admin |
| | `PUT /users/update/{id}` | Admin |
| | `DELETE /users/delete/{id}` | Admin |
| Productos | `GET /products` | Público |
| | `GET /products/{id}` | Público |
| | `POST /products/create` | Admin |
| | `PUT /products/edit/{id}` | Admin |
| | `DELETE /products/delete/{id}` | Admin |
| Categorías | `GET /categories` | Público |
| | `POST /categories/create` | Admin |
| | `PUT /categories/edit/{id}` | Admin |
| | `DELETE /categories/delete/{id}` | Admin |
| Favoritos | `GET /favorites` | Token |
| | `POST /favorites/create/{productId}` | Token |
| | `DELETE /favorites/delete/{productId}` | Token |
| Pedidos | `GET /order` | Token |
| | `GET /order/{id}` | Token |
| | `POST /order/create` | Token |
| Pagos | `POST /payments/checkout/{orderId}` | Token |
| | `POST /payments/webhook` | Firma de Stripe |

## Decisiones técnicas

- **Los precios nunca vienen del cliente.** El cliente solo envía producto y cantidad; el servidor lee los precios de la base de datos y calcula el total.
- **El pago se confirma por webhook, no desde la página de éxito.** Esa página la puede abrir cualquiera. El webhook es una llamada firmada por Stripe, y el servidor verifica la firma con el cuerpo original de la petición.
- **El webhook es idempotente.** Stripe puede enviar el mismo evento más de una vez: si el pedido ya no está `pending`, no se hace nada y el stock no se descuenta dos veces.
- **El stock se descuenta de forma atómica.** Dentro de una transacción, con `UPDATE ... WHERE stock >= cantidad`, para no vender más unidades de las que hay aunque dos pagos lleguen a la vez.
- **El usuario siempre sale del token.** Ningún endpoint recibe un `userId` por URL o body, así nadie puede ver ni modificar datos de otro usuario.
- **Los pedidos se consultan filtrando por usuario.** Pedir el pedido de otra persona responde igual que pedir uno que no existe.
- **Borrado lógico de usuarios** (`active = false`), para conservar el historial.
- **Una sesión de pago por pedido.** Si ya existe una abierta, se reutiliza; las sesiones caducan a los 30 minutos.

## Instalación y ejecución

### Requisitos

- Node.js 20 o superior
- PostgreSQL
- Una cuenta de Stripe en modo de pruebas y la [CLI de Stripe](https://docs.stripe.com/stripe-cli)

### Pasos

```bash
git clone https://github.com/danielvillarraga52-source/football-shirts-api.git
cd football-shirts-api
npm install
```

Crea la base de datos:

```sql
CREATE DATABASE store_shirts;
```

Crea un archivo `.env` en la raíz (hay una plantilla en `.env.example`):

```env
PORT=3000
JWT_SECRET=un_texto_largo_y_aleatorio

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña
DB_NAME=store_shirts

STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
CLIENT_URL=http://localhost:3000
```

Inicia el servidor en modo desarrollo (las tablas se crean al arrancar):

```bash
npm run dev
```

En otra terminal, deja corriendo el reenvío de webhooks de Stripe y copia el `whsec_...` que imprime en `STRIPE_WEBHOOK_SECRET`:

```bash
stripe listen --events checkout.session.completed,checkout.session.expired --forward-to localhost:3000/payments/webhook
```

Reinicia el servidor tras cambiar el `.env`. Después abre **http://localhost:3000/api-docs**.

## Cómo probar la compra en Swagger

1. `POST /users/create` y `POST /users/login`. Copia el `token`.
2. Pulsa **Authorize** y pega el token (sin la palabra `Bearer`).
3. `GET /products` para elegir un producto.
4. `POST /order/create` con `{"items":[{"productId":1,"quantity":2}]}`. Anota el `id` del pedido.
5. `POST /payments/checkout/{orderId}`, copia la `url` y ábrela.
6. Paga con la tarjeta de prueba `4242 4242 4242 4242`, una fecha futura y cualquier CVC.
7. `GET /order/{id}` debe mostrar `status: "paid"`, y el stock del producto habrá bajado.

Tras pagar, Stripe redirige a una dirección que esta API no sirve (no hay frontend). Es esperable: el pago y el cambio de estado ya ocurrieron.

**Usuario administrador:** registra un usuario y conviértelo en admin desde la base de datos:

```sql
UPDATE users SET role = 'admin' WHERE email = 'tu@correo.com';
```

Vuelve a iniciar sesión para obtener un token con el nuevo rol.

## Despliegue en Render

La API está desplegada en [Render](https://render.com) (plan gratuito) con una base de datos PostgreSQL de Render. El servicio se construye desde este repositorio y se redespliega con cada `git push`.

> El plan gratuito suspende el servicio tras unos minutos sin tráfico: la primera petición puede tardar cerca de un minuto en responder.

- **Build:** `npm install --include=dev && npm run build` (compila TypeScript a `dist/`)
- **Start:** `npm start` (ejecuta `node dist/index.js`)

Variables de entorno del servicio de la API:

| Variable | Valor |
|---|---|
| `PORT` | Lo asigna Render automáticamente |
| `JWT_SECRET` | Texto largo y aleatorio |
| `DB_HOST` | Host interno de la base de datos de Render |
| `DB_PORT` | `5432` |
| `DB_USER` | Usuario de la base de datos |
| `DB_PASSWORD` | Contraseña de la base de datos |
| `DB_NAME` | Nombre de la base de datos |
| `STRIPE_SECRET_KEY` | Clave `sk_test_...` de Stripe |
| `STRIPE_WEBHOOK_SECRET` | Clave `whsec_...` del endpoint registrado en el panel de Stripe |
| `CLIENT_URL` | URL pública de la API |

Las credenciales viven solo en las variables de entorno de Render, nunca en el código ni en el repositorio.

El webhook de Stripe está registrado en el panel de Stripe (modo de pruebas) apuntando a `https://tu-servicio.onrender.com/payments/webhook`, con los eventos `checkout.session.completed` y `checkout.session.expired`.

## Mejoras futuras

- Frontend con React
- Validación de datos de entrada con Zod
- Migraciones en lugar de `synchronize`
- Tests automatizados (autenticación, creación de pedidos y webhook)
- Reembolso automático cuando se paga un pedido sin stock
- Paginación, búsqueda y filtros en el catálogo
- Cancelar automáticamente los pedidos cuyo pago expira
- Docker y un pipeline de integración continua

## Autor

**Daniel Villarraga**: https://www.linkedin.com/in/danielvillarraga
https://github.com/danielvillarraga52-source/football-shirts-api