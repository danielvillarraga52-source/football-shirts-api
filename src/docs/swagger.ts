/* ---------- Helpers para no repetir código ---------- */

// Marca un endpoint como protegido: pone el candado y exige el token
const auth = [{ bearerAuth: [] }];

// Convierte { "200": "texto" } en el formato que pide OpenAPI
const r = (codes: Record<string, string>) => {
  const out: Record<string, { description: string }> = {};
  for (const code in codes) out[code] = { description: codes[code]! };
  return out;
};

// Arma el requestBody: el JSON que envía el cliente
const body = (properties: Record<string, unknown>, required: string[] = []) => ({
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
const pathParam = (name: string, description: string) => [
  { name, in: "path", required: true, description, schema: { type: "integer", example: 1 } },
];

// Un campo de texto y un campo numérico, con su valor de ejemplo
const str = (example: string, description?: string) => ({
  type: "string",
  example,
  ...(description ? { description } : {}),
});

const int = (example: number, description?: string) => ({
  type: "integer",
  example,
  ...(description ? { description } : {}),
});

// Respuestas de error que se repiten en muchos endpoints
const e401 = { "401": "Sin token o token inválido" };
const e403 = { "403": "No autorizado: requiere rol admin" };





export const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "API de Camisetas de Fútbol",
    version: "1.0.0",
    description: "E-commerce con autenticación JWT, favoritos, pedidos y pagos con Stripe.",
  },
  servers: [{ url: "http://localhost:3000" }],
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
        requestBody: body(
          {
            name: str("Ana"),
            lastName: str("Pérez"),
            email: str("ana@correo.com"),
            passwordHash: str("Clave1234", "La contraseña en texto plano; el servidor la guarda cifrada"),
          },
          ["name", "lastName", "email", "passwordHash"]
        ),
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
        requestBody: body(
          { email: str("ana@correo.com"), password: str("Clave1234") },
          ["email", "password"]
        ),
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
  },
};