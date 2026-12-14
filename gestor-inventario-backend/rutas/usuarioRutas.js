import express from 'express';
import { obtenerUsuarios, crearUsuario, actualizarUsuario } from '../controladores/usuarioControlador.js';
import { protegerRuta, soloAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/usuarios:
 *   get:
 *     summary: Listar todos los usuarios (Solo Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *   post:
 *     summary: Crear nuevo usuario con rol (Solo Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 */
router.route('/')
  .get(protegerRuta, soloAdmin, obtenerUsuarios)
  .post(protegerRuta, soloAdmin, crearUsuario);

/**
 * @swagger
 * /api/usuarios/{id}:
 *   put:
 *     summary: Cambiar rol o estado activo de un usuario (Solo Admin)
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 */
router.put('/:id', protegerRuta, soloAdmin, actualizarUsuario);

export default router;
