// =====================================================================
// index.js  -  Punto de entrada del Backend (Express + MongoDB + Swagger)
// =====================================================================
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import swaggerUi from 'swagger-ui-express';

import { conectarDB } from './config/bd.js';
import { swaggerSpec } from './config/swagger.js';
import Usuario from './modelos/Usuario.js';
import Producto from './modelos/Producto.js';

import authRutas from './rutas/authRutas.js';
import productoRutas from './rutas/productoRutas.js';
import movimientoRutas from './rutas/movimientoRutas.js';
import usuarioRutas from './rutas/usuarioRutas.js';
import logRutas from './rutas/logRutas.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Documentación Swagger
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas de la API
app.use('/api/auth', authRutas);
app.use('/api/productos', productoRutas);
app.use('/api/movimientos', movimientoRutas);
app.use('/api/usuarios', usuarioRutas);
app.use('/api/logs', logRutas);

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API Gestor de Inventario funcionando',
    swagger: 'http://localhost:5000/api/docs'
  });
});

// Crea usuarios y productos iniciales en MongoDB si la base está vacía
const inicializarDatosBase = async () => {
  const totalUsuarios = await Usuario.countDocuments();
  if (totalUsuarios === 0) {
    const salt = await bcrypt.genSalt(10);
    await Usuario.create([
      {
        nombre: 'Administrador',
        email: 'admin@tienda.com',
        password: await bcrypt.hash('Admin123!', salt),
        rol: 'admin',
        activo: true
      },
      {
        nombre: 'Empleado Tienda',
        email: 'empleado@tienda.com',
        password: await bcrypt.hash('Empleado123!', salt),
        rol: 'empleado',
        activo: true
      }
    ]);
    console.log('👤 Usuarios iniciales creados en MongoDB:');
    console.log('   Admin: admin@tienda.com / Admin123!');
    console.log('   Empleado: empleado@tienda.com / Empleado123!');
  }

  const totalProductos = await Producto.countDocuments();
  if (totalProductos === 0) {
    await Producto.create([
      { nombre: 'Arroz blanco 1 kg', categoria: 'Abarrotes', precio: 8.5, stock: 24 },
      { nombre: 'Aceite vegetal 900 ml', categoria: 'Abarrotes', precio: 14.0, stock: 12 },
      { nombre: 'Leche entera 1 L', categoria: 'Lácteos', precio: 7.0, stock: 4 },
      { nombre: 'Refresco cola 2 L', categoria: 'Bebidas', precio: 11.0, stock: 18 },
      { nombre: 'Detergente en polvo 800 g', categoria: 'Limpieza', precio: 16.5, stock: 3 }
    ]);
    console.log('📦 Productos iniciales cargados en MongoDB.');
  }
};

const PORT = process.env.PORT || 5000;

conectarDB().then(async () => {
  await inicializarDatosBase();
  app.listen(PORT, () => {
    console.log(`🚀 Backend corriendo en: http://localhost:${PORT}`);
    console.log(`📚 Documentación Swagger: http://localhost:${PORT}/api/docs`);
  });
});
