import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Usuario from '../modelos/Usuario.js';
import LogAcceso from '../modelos/LogAcceso.js';

const MAX_INTENTOS = 3;
const SEGUNDOS_BLOQUEO = 60;

const generarToken = (id, rol) => {
  return jwt.sign({ id, rol }, process.env.JWT_SECRET, { expiresIn: '8h' });
};

const validarPasswordFuerte = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  return regex.test(password);
};

// POST /api/auth/register
export const registrarUsuario = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios.' });
    }
    if (!validarPasswordFuerte(password)) {
      return res.status(400).json({
        mensaje: 'La contraseña debe tener al menos 8 caracteres, mayúscula, minúscula, número y símbolo.'
      });
    }

    const existe = await Usuario.findOne({ email: email.toLowerCase() });
    if (existe) {
      return res.status(400).json({ mensaje: 'Ya existe un usuario con ese correo.' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordEncriptada = await bcrypt.hash(password, salt);

    const nuevo = await Usuario.create({
      nombre,
      email: email.toLowerCase(),
      password: passwordEncriptada,
      rol: 'empleado',
      activo: true
    });

    res.status(201).json({
      mensaje: 'Usuario registrado correctamente.',
      usuario: { id: nuevo._id, nombre: nuevo.nombre, email: nuevo.email, rol: nuevo.rol }
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar usuario.', error: error.message });
  }
};

// POST /api/auth/login
export const iniciarSesion = async (req, res) => {
  try {
    const { email, password, captchaToken } = req.body;
    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1').replace('::ffff:', '');
    const navegador = req.headers['user-agent'] || 'Desconocido';

    if (!captchaToken) {
      return res.status(400).json({ mensaje: 'Debes completar la verificación CAPTCHA de Cloudflare.' });
    }

    // Validar token contra la API oficial de Cloudflare Turnstile
    const respuestaCf = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: process.env.TURNSTILE_SECRET_KEY || '1x0000000000000000000000000000000AA',
        response: captchaToken,
      }),
    });

    const datosCf = await respuestaCf.json();
    if (!datosCf.success) {
      return res.status(400).json({ mensaje: 'Verificación CAPTCHA de Cloudflare inválida o expirada.' });
    }

    const usuario = await Usuario.findOne({ email: email.toLowerCase() });
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos.' });
    }

    if (usuario.bloqueadoHasta && usuario.bloqueadoHasta > new Date()) {
      const segundos = Math.ceil((usuario.bloqueadoHasta - new Date()) / 1000);
      return res.status(403).json({
        mensaje: `Cuenta bloqueada. Intenta en ${segundos} segundos.`,
        segundosBloqueo: segundos
      });
    }

    const esCorrecta = await bcrypt.compare(password, usuario.password);
    if (!esCorrecta) {
      usuario.intentosFallidos += 1;
      if (usuario.intentosFallidos >= MAX_INTENTOS) {
        usuario.bloqueadoHasta = new Date(Date.now() + SEGUNDOS_BLOQUEO * 1000);
        usuario.intentosFallidos = 0;
        await usuario.save();
        return res.status(403).json({
          mensaje: `Demasiados intentos. Cuenta bloqueada por ${SEGUNDOS_BLOQUEO} segundos.`,
          segundosBloqueo: SEGUNDOS_BLOQUEO
        });
      }
      await usuario.save();
      const quedan = MAX_INTENTOS - usuario.intentosFallidos;
      return res.status(401).json({
        mensaje: `Correo o contraseña incorrectos. Te quedan ${quedan} intentos.`
      });
    }

    if (!usuario.activo) {
      return res.status(403).json({ mensaje: 'Este usuario está desactivado. Habla con el administrador.' });
    }

    usuario.intentosFallidos = 0;
    usuario.bloqueadoHasta = null;
    await usuario.save();

    await LogAcceso.create({
      usuario: usuario.email,
      accion: 'Ingreso',
      ip,
      navegador
    });

    const token = generarToken(usuario._id, usuario.rol);

    res.json({
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión.', error: error.message });
  }
};

// POST /api/auth/logout
export const cerrarSesion = async (req, res) => {
  try {
    const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1').replace('::ffff:', '');
    const navegador = req.headers['user-agent'] || 'Desconocido';

    await LogAcceso.create({
      usuario: req.usuario.email,
      accion: 'Salida',
      ip,
      navegador
    });

    res.json({ mensaje: 'Sesión cerrada correctamente.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al cerrar sesión.', error: error.message });
  }
};

// POST /api/auth/recuperar
export const recuperarPassword = async (req, res) => {
  try {
    const { email, nuevaPassword } = req.body;
    if (!validarPasswordFuerte(nuevaPassword)) {
      return res.status(400).json({
        mensaje: 'La nueva contraseña debe tener al menos 8 caracteres, mayúscula, minúscula, número y símbolo.'
      });
    }

    const usuario = await Usuario.findOne({ email: email.toLowerCase() });
    if (!usuario) {
      return res.status(404).json({ mensaje: 'No existe ningún usuario con ese correo.' });
    }

    const salt = await bcrypt.genSalt(10);
    usuario.password = await bcrypt.hash(nuevaPassword, salt);
    usuario.intentosFallidos = 0;
    usuario.bloqueadoHasta = null;
    await usuario.save();

    res.json({ mensaje: 'Contraseña actualizada correctamente.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al recuperar contraseña.', error: error.message });
  }
};