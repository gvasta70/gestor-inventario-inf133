# Gestor de Inventario de Tienda Pequeña — Front end (React)

Proyecto INF133. Esta es la parte **front end**. Todavía no hay back end: los datos se
guardan en el navegador (`localStorage`) y están preparados para cambiarse por la API
(Node.js + Express + MongoDB) más adelante.

## Cómo ejecutarlo

1. Instala [Node.js](https://nodejs.org) (versión 18 o superior).
2. Abre una terminal dentro de esta carpeta y ejecuta:

```bash
npm install     # descarga las librerías (solo la primera vez)
npm run dev     # inicia el proyecto
```

3. Abre en el navegador la dirección que aparece (normalmente http://localhost:5173).

**Cuentas de prueba**

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@tienda.com | Admin123! |
| Empleado | empleado@tienda.com | Empleado123! |

## Librerías usadas

| Librería | Para qué sirve |
|---|---|
| `react` / `react-dom` | Construir la interfaz con componentes |
| `react-router-dom` | Cambiar de pantalla (rutas) sin recargar la página |
| `recharts` | Gráficos de barras y de pastel |
| `jspdf` + `jspdf-autotable` | Crear y descargar los reportes en PDF |
| `vite` | Herramienta que arranca y compila el proyecto |

## Estructura de carpetas

```
src/
├── main.jsx            Punto de entrada de React
├── App.jsx             Mapa de rutas (qué pantalla va en cada dirección)
├── context/            AuthContext: guarda quién inició sesión
├── components/         Piezas reutilizables (menú, modal, captcha...)
├── pages/              Una pantalla por archivo
├── services/           Capa de datos (hoy localStorage, mañana la API)
├── utils/              Funciones auxiliares (hash, fuerza de contraseña...)
└── styles/index.css    Todos los colores y estilos
```

## Dónde está cada módulo del PDF

| # | Módulo | Archivos |
|---|---|---|
| 1 | Login y registro | `pages/Login.jsx`, `Register.jsx`, `ForgotPassword.jsx`, `components/Captcha.jsx`, `PasswordStrength.jsx`, `services/authService.js` |
| 2 | Menú y navegación | `components/Layout.jsx` (responsive para celular) |
| 3 | Gestión de productos | `pages/Products.jsx`, `services/productService.js` |
| 4 | Movimientos de stock | `pages/Movements.jsx`, `services/movementService.js` |
| 5 | Reportes en PDF | `pages/Reports.jsx` |
| 6 | Gráficos | `pages/Dashboard.jsx` |
| 7 | Usuarios y permisos | `pages/Users.jsx`, `components/ProtectedRoute.jsx` |
| 8 | Registro de accesos | `pages/AccessLog.jsx`, `services/logService.js` |

## Cómo se conectará con el back end

Las pantallas **nunca** leen `localStorage` directamente: siempre llaman a una función de
`src/services/`. Cuando el back end esté listo solo se reescriben esas funciones, por ejemplo:

```js
// Ahora (sin back end)
export async function listarProductos() {
  return leer('productos').filter((p) => !p.eliminado)
}

// Después (con back end)
export async function listarProductos() {
  const respuesta = await fetch(`${import.meta.env.VITE_API_URL}/productos`)
  return respuesta.json()
}
```

Endpoints sugeridos para el back end:

| Servicio | Endpoint |
|---|---|
| Login / registro / recuperar | `POST /api/auth/login`, `/register`, `/recuperar` |
| Productos | `GET/POST /api/productos`, `PUT/DELETE /api/productos/:id` |
| Movimientos | `GET/POST /api/movimientos` |
| Usuarios | `GET/POST /api/usuarios`, `PUT /api/usuarios/:id` |
| Accesos (log) | `GET /api/accesos` |

Cosas que hoy son simuladas y deben pasar al back end:
- **Contraseña**: aquí se usa SHA-256; en el servidor se usa `bcrypt`.
- **IP del usuario**: solo el servidor la conoce (`req.ip`).
- **Sesión**: aquí es `sessionStorage`; en el servidor se usa un token JWT.
- **Bloqueo de 3 intentos** y **recuperar contraseña por correo**: se validan en el servidor.
- **Actualizar el stock** al registrar un movimiento: lo hace el servidor.

## Resumen para explicar al docente

1. React divide la pantalla en **componentes** (funciones que devuelven HTML).
2. Los **estados** (`useState`) guardan datos que, al cambiar, redibujan la pantalla.
3. `useEffect` ejecuta código al abrir una pantalla (por ejemplo, cargar la lista de productos).
4. `react-router` decide qué pantalla mostrar según la dirección; `ProtectedRoute` bloquea las privadas.
5. La carpeta `services` separa la lógica de datos, así el back end se conecta sin tocar las pantallas.
