import express from 'express';
import { obtenerLogs } from '../controladores/logControlador.js';
import { protegerRuta, soloAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/logs:
 *   get:
 *     summary: Consultar auditoría de ingresos y salidas (Solo Admin)
 *     tags: [Auditoría]
 *     security:
 *       - bearerAuth: []
 */
router.get('/', protegerRuta, soloAdmin, obtenerLogs);

export default router;
