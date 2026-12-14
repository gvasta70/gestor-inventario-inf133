# Gestor de Inventario de Tienda Pequeña (Proyecto Completo)

Estructura del proyecto unificado:
- `gestor-inventario-backend/` -> API RESTful en Node.js + Express + MongoDB Atlas + Swagger
- `gestor-inventario-frontend/` -> Aplicación React + Vite conectada a la API real

## 1. Arrancar el Backend
1. Abre `gestor-inventario-backend/.env` y reemplaza `AQUI_TU_CONTRASEÑA` con la contraseña real de tu usuario `gcruzq_db_user` en MongoDB Atlas (`gvasta60`).
2. Abre una terminal en `gestor-inventario-backend/` y ejecuta:
   ```bash
   npm install
   npm run dev
   ```
3. Documentación Swagger disponible en: `http://localhost:5000/api/docs`

## 2. Arrancar el Frontend
1. Abre otra terminal en `gestor-inventario-frontend/` y ejecuta:
   ```bash
   npm install
   npm run dev
   ```
2. Abre `http://localhost:5173` en tu navegador e inicia sesión con las cuentas que aparecen en pantalla:
   - **Admin:** `admin@tienda.com` / `Admin123!`
   - **Empleado:** `empleado@tienda.com` / `Empleado123!`
