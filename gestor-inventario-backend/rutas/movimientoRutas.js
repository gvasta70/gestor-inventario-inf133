import express from 'express';
import { obtenerMovimientos, registrarMovimiento } from '../controladores/movimientoControlador.js';
import { protegerRuta } from '../middlewares/authMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/movimientos:
 *   get:
 *     summary: Listar movimientos de entrada y salida de stock
 *     tags: [Movimientos]
 *     security:
 *       - bearerAuth: []
 *   post:
 *     summary: Registrar entrada/salida y actualizar stock automáticamente
 *     tags: [Movimientos]
 *     security:
 *       - bearerAuth: []
 */
router.route('/')
  .get(protegerRuta, obtenerMovimientos)
  .post(protegerRuta, registrarMovimiento);

export default router;
