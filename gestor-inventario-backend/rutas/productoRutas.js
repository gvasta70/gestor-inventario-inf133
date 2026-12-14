import express from 'express';
import { obtenerProductos, crearProducto, actualizarProducto, eliminarProducto } from '../controladores/productoControlador.js';
import { protegerRuta } from '../middlewares/authMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/productos:
 *   get:
 *     summary: Listar todos los productos activos
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *   post:
 *     summary: Crear un nuevo producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 */
router.route('/')
  .get(protegerRuta, obtenerProductos)
  .post(protegerRuta, crearProducto);

/**
 * @swagger
 * /api/productos/{id}:
 *   put:
 *     summary: Editar producto existente
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *   delete:
 *     summary: Eliminación lógica de producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 */
router.route('/:id')
  .put(protegerRuta, actualizarProducto)
  .delete(protegerRuta, eliminarProducto);

export default router;
