import express from 'express';
import { registrarUsuario, iniciarSesion, cerrarSesion, recuperarPassword } from '../controladores/authControlador.js';
import { protegerRuta } from '../middlewares/authMiddleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrar nuevo usuario (encriptación bcrypt y validación de clave fuerte)
 *     tags: [Autenticación]
 *     responses:
 *       201:
 *         description: Usuario registrado
 */
router.post('/register', registrarUsuario);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesión (control de 3 intentos, bloqueo temporal, JWT y registro de acceso)
 *     tags: [Autenticación]
 *     responses:
 *       200:
 *         description: Sesión iniciada con JWT
 */
router.post('/login', iniciarSesion);

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Cerrar sesión y guardar registro de salida
 *     tags: [Autenticación]
 *     security:
 *       - bearerAuth: []
 */
router.post('/logout', protegerRuta, cerrarSesion);

/**
 * @swagger
 * /api/auth/recuperar:
 *   post:
 *     summary: Restablecer contraseña de usuario
 *     tags: [Autenticación]
 */
router.post('/recuperar', recuperarPassword);

export default router;
