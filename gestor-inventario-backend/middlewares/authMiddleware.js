import jwt from 'jsonwebtoken';
import Usuario from '../modelos/Usuario.js';

export const protegerRuta = async (req, res, next) => {
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      const token = req.headers.authorization.split(' ')[1];
      const decodificado = jwt.verify(token, process.env.JWT_SECRET);

      req.usuario = await Usuario.findById(decodificado.id).select('-password');
      if (!req.usuario || !req.usuario.activo) {
        return res.status(401).json({ mensaje: 'Usuario no autorizado o desactivado.' });
      }
      next();
    } catch {
      return res.status(401).json({ mensaje: 'Sesión inválida o expirada.' });
    }
  } else {
    return res.status(401).json({ mensaje: 'No hay token de autorización.' });
  }
};

export const soloAdmin = (req, res, next) => {
  if (req.usuario && req.usuario.rol === 'admin') {
    next();
  } else {
    res.status(403).json({ mensaje: 'Acceso denegado: Se requiere rol de Administrador.' });
  }
};
