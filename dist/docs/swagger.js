"use strict";
/* ---------- Helpers para no repetir código ---------- */
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerSpec = void 0;
// Marca un endpoint como protegido: pone el candado y exige el token
const auth = [{ bearerAuth: [] }];
// Convierte { "200": "texto" } en el formato que pide OpenAPI
const r = (codes) => {
    const out = {};
    for (const code in codes)
        out[code] = { description: codes[code] };
    return out;
};
// Arma el requestBody: el JSON que envía el cliente
const body = (properties, required = []) => ({
    required: true,
    content: {
        "application/json": {
            schema: {
                type: "object",
                ...(required.length ? { required } : {}),
                properties,
            },
        },
    },
});
// Arma el parámetro de la URL, como el {id}
const pathParam = (name, description) => [
    { name, in: "path", required: true, description, schema: { type: "integer", example: 1 } },
];
// Un campo de texto y un campo numérico, con su valor de ejemplo
const str = (example, description) => ({
    type: "string",
    example,
    ...(description ? { description } : {}),
});
const int = (example, description) => ({
    type: "integer",
    example,
    ...(description ? { description } : {}),
});
// Respuestas de error que se repiten en muchos endpoints
const e401 = { "401": "Sin token o token inválido" };
const e403 = { "403": "No autorizado: requiere rol admin" };
exports.swaggerSpec = {
    openapi: "3.0.0",
    info: {
        title: "API de Camisetas de Fútbol",
        version: "1.0.0",
        description: "E-commerce con autenticación JWT, favoritos, pedidos y pagos con Stripe.",
    },
    servers: [
        {
            url: "https://football-shirts-api.onrender.com",
            description: "Servidor de producción - Render"
        },
        {
            url: "http://localhost:3000",
            description: "Servidor local"
        }
    ],
    tags: [
        { name: "Usuarios", description: "Registro, login y gestión de usuarios" },
        { name: "Productos", description: "Catálogo de camisetas" },
        { name: "Categorías", description: "Categorías de productos" },
        { name: "Favoritos", description: "Productos favoritos del usuario logueado" },
        { name: "Pedidos", description: "Pedidos del usuario logueado" },
        { name: "Pagos", description: "Pasarela de pagos con Stripe" },
    ],
    components: {
        securitySchemes: {
            bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
        },
    },
    paths: {
        "/users/create": {
            post: {
                tags: ["Usuarios"],
                summary: "Registrar un usuario",
                description: "El usuario se crea siempre con rol customer.",
                requestBody: body({
                    name: str("nuevo"),
                    lastName: str("prueba"),
                    email: str("nuevo@correo.com"),
                    passwordHash: str("segura", "La contraseña en texto plano; el servidor la guarda cifrada"),
                }, ["name", "lastName", "email", "passwordHash"]),
                responses: r({
                    "200": "Usuario creado. Devuelve el usuario y su token",
                    "400": "Faltan datos o el email ya está registrado",
                }),
            },
        },
        "/users/login": {
            post: {
                tags: ["Usuarios"],
                summary: "Iniciar sesión y obtener el token",
                requestBody: body({ email: str("ela@gmail.com"), password: str("segura") }, ["email", "password"]),
                responses: r({
                    "200": "Devuelve el usuario y el token JWT (dura 2 horas)",
                    "401": "Credenciales inválidas",
                }),
            },
        },
        "/users/profile": {
            get: {
                tags: ["Usuarios"],
                summary: "Ver mi perfil",
                security: auth,
                responses: r({ "200": "Datos del usuario logueado", ...e401, "404": "Usuario no encontrado" }),
            },
        },
        "/users": {
            get: {
                tags: ["Usuarios"],
                summary: "Listar todos los usuarios (solo admin)",
                security: auth,
                responses: r({ "200": "Lista de usuarios", ...e401, ...e403 }),
            },
        },
        "/users/{id}": {
            get: {
                tags: ["Usuarios"],
                summary: "Ver un usuario por id (solo admin)",
                security: auth,
                parameters: pathParam("id", "Id del usuario"),
                responses: r({ "200": "Datos del usuario", ...e401, ...e403, "400": "Usuario no encontrado" }),
            },
        },
        "/users/update/{id}": {
            put: {
                tags: ["Usuarios"],
                summary: "Editar un usuario (solo admin)",
                description: "Todos los campos son opcionales: se actualizan solo los que se envían.",
                security: auth,
                parameters: pathParam("id", "Id del usuario"),
                requestBody: body({
                    name: str("Ana María"),
                    email: str("ana.nueva@correo.com"),
                    passwordHash: str("NuevaClave123", "Nueva contraseña en texto plano; se guarda cifrada"),
                }),
                responses: r({ "200": "Usuario actualizado", ...e401, ...e403, "400": "Usuario no encontrado" }),
            },
        },
        "/users/delete/{id}": {
            delete: {
                tags: ["Usuarios"],
                summary: "Desactivar un usuario (solo admin)",
                description: "Borrado lógico: el usuario queda con active = false.",
                security: auth,
                parameters: pathParam("id", "Id del usuario"),
                responses: r({ "200": "Usuario desactivado", ...e401, ...e403, "404": "Usuario no encontrado" }),
            },
        },
        /* ===================== PRODUCTOS ===================== */
        "/products": {
            get: {
                tags: ["Productos"],
                summary: "Listar el catálogo",
                responses: r({ "200": "Lista de productos con su categoría" }),
            },
        },
        "/products/{id}": {
            get: {
                tags: ["Productos"],
                summary: "Ver el detalle de un producto",
                parameters: pathParam("id", "Id del producto"),
                responses: r({ "200": "Producto con su categoría", "400": "El producto no existe" }),
            },
        },
        "/products/create": {
            post: {
                tags: ["Productos"],
                summary: "Crear un producto (solo admin)",
                security: auth,
                requestBody: body({
                    name: str("Camiseta Colombia Local 2025"),
                    description: str("Camiseta oficial de la selección"),
                    price: int(199900, "Precio en pesos colombianos"),
                    stock: int(20),
                    imageUrl: str("https://ejemplo.com/colombia.jpg"),
                    categoryId: int(1, "Id de una categoría que ya exista"),
                }, ["name", "price", "stock", "categoryId"]),
                responses: r({
                    "201": "Producto creado",
                    ...e401,
                    ...e403,
                    "400": "La categoría no existe o los datos son inválidos",
                }),
            },
        },
        "/products/edit/{id}": {
            put: {
                tags: ["Productos"],
                summary: "Editar un producto (solo admin)",
                description: "Todos los campos son opcionales: se actualizan solo los que se envían.",
                security: auth,
                parameters: pathParam("id", "Id del producto"),
                requestBody: body({
                    name: str("Camiseta Colombia Visitante 2025"),
                    description: str("Nueva descripción"),
                    price: int(210000),
                    stock: int(15),
                    imageUrl: str("https://ejemplo.com/nueva.jpg"),
                }),
                responses: r({ "200": "Producto actualizado", ...e401, ...e403, "400": "El producto no existe" }),
            },
        },
        "/products/delete/{id}": {
            delete: {
                tags: ["Productos"],
                summary: "Eliminar un producto (solo admin)",
                description: "No se puede eliminar un producto que ya forma parte de un pedido.",
                security: auth,
                parameters: pathParam("id", "Id del producto"),
                responses: r({ "200": "Producto eliminado", ...e401, ...e403, "400": "No se pudo eliminar" }),
            },
        },
        /* ===================== CATEGORÍAS ===================== */
        "/categories": {
            get: {
                tags: ["Categorías"],
                summary: "Listar las categorías",
                responses: r({ "200": "Lista de categorías", "400": "No hay categorías registradas" }),
            },
        },
        "/categories/create": {
            post: {
                tags: ["Categorías"],
                summary: "Crear una categoría (solo admin)",
                security: auth,
                requestBody: body({ name: str("Liga brasileña"), slug: str("liga-brasilena") }, ["name", "slug"]),
                responses: r({ "200": "Categoría creada", ...e401, ...e403, "400": "La categoría ya existe" }),
            },
        },
        "/categories/edit/{id}": {
            put: {
                tags: ["Categorías"],
                summary: "Editar una categoría (solo admin)",
                security: auth,
                parameters: pathParam("id", "Id de la categoría"),
                requestBody: body({ name: str("Liga española"), slug: str("liga-espanola") }, ["name", "slug"]),
                responses: r({ "200": "Categoría actualizada", ...e401, ...e403, "400": "La categoría no existe" }),
            },
        },
        "/categories/delete/{id}": {
            delete: {
                tags: ["Categorías"],
                summary: "Eliminar una categoría (solo admin)",
                description: "No se puede eliminar una categoría que tenga productos.",
                security: auth,
                parameters: pathParam("id", "Id de la categoría"),
                responses: r({ "200": "Categoría eliminada", ...e401, ...e403, "400": "No se pudo eliminar" }),
            },
        },
        /* ===================== FAVORITOS ===================== */
        "/favorites": {
            get: {
                tags: ["Favoritos"],
                summary: "Ver mis productos favoritos",
                security: auth,
                responses: r({ "200": "Lista de favoritos, cada uno con los datos del producto", ...e401 }),
            },
        },
        "/favorites/create/{productId}": {
            post: {
                tags: ["Favoritos"],
                summary: "Agregar un producto a mis favoritos",
                description: "El usuario sale del token: solo se envía el id del producto en la URL.",
                security: auth,
                parameters: pathParam("productId", "Id del producto"),
                responses: r({
                    "201": "Favorito creado",
                    ...e401,
                    "400": "El producto no existe o ya está en favoritos",
                }),
            },
        },
        "/favorites/delete/{productId}": {
            delete: {
                tags: ["Favoritos"],
                summary: "Quitar un producto de mis favoritos",
                security: auth,
                parameters: pathParam("productId", "Id del producto"),
                responses: r({ "200": "Favorito eliminado", ...e401, "400": "El producto no estaba en favoritos" }),
            },
        },
        /* ===================== PEDIDOS ===================== */
        "/order": {
            get: {
                tags: ["Pedidos"],
                summary: "Ver mis pedidos",
                security: auth,
                responses: r({ "200": "Lista de mis pedidos", ...e401 }),
            },
        },
        "/order/{id}": {
            get: {
                tags: ["Pedidos"],
                summary: "Ver el detalle de uno de mis pedidos",
                description: "Incluye los productos comprados y el precio unitario al que se compraron.",
                security: auth,
                parameters: pathParam("id", "Id del pedido"),
                responses: r({ "200": "Pedido con sus productos", ...e401, "400": "Pedido no encontrado" }),
            },
        },
        "/order/create": {
            post: {
                tags: ["Pedidos"],
                summary: "Crear un pedido",
                description: "El cliente solo envía producto y cantidad; el servidor lee los precios de la base de datos " +
                    "y calcula el total. El pedido queda en estado pending y el stock no se descuenta hasta que se confirme el pago.",
                security: auth,
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                required: ["items"],
                                properties: {
                                    items: {
                                        type: "array",
                                        items: {
                                            type: "object",
                                            required: ["productId", "quantity"],
                                            properties: { productId: int(1), quantity: int(2) },
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
                responses: r({
                    "201": "Pedido creado en estado pending",
                    ...e401,
                    "400": "Pedido vacío, producto inexistente, cantidad inválida o sin stock",
                }),
            },
        },
        /* ===================== PAGOS ===================== */
        "/payments/checkout/{orderId}": {
            post: {
                tags: ["Pagos"],
                summary: "Crear la sesión de pago de Stripe para un pedido",
                description: "Devuelve una `url`: ábrela y paga con la tarjeta de prueba 4242 4242 4242 4242, " +
                    "fecha futura y cualquier CVC. Si el pedido ya tiene una sesión abierta, devuelve la misma. " +
                    "La sesión caduca a los 30 minutos.",
                security: auth,
                parameters: pathParam("orderId", "Id del pedido a pagar"),
                responses: r({
                    "200": "Devuelve la url de pago y el id del pedido",
                    ...e401,
                    "400": "Pedido no encontrado, ya no está pendiente o sin stock",
                }),
            },
        },
        "/payments/webhook": {
            post: {
                tags: ["Pagos"],
                summary: "Webhook de Stripe (lo llama Stripe, no se prueba desde aquí)",
                description: "Stripe avisa a este endpoint cuando un pago se completa. Se verifica la firma del evento " +
                    "(cabecera Stripe-Signature). Si el pago está confirmado, el pedido pasa a paid y se descuenta " +
                    "el stock dentro de una transacción. Es idempotente: un aviso repetido no descuenta dos veces.",
                parameters: [
                    {
                        name: "Stripe-Signature",
                        in: "header",
                        required: true,
                        description: "Firma del evento, generada por Stripe",
                        schema: { type: "string" },
                    },
                ],
                responses: r({
                    "200": "Evento recibido",
                    "400": "Firma inválida",
                    "500": "Error procesando el evento (Stripe reintenta)",
                }),
            },
        },
    },
};
//# sourceMappingURL=swagger.js.map