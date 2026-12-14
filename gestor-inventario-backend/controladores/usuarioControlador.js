import bcrypt from 'bcryptjs';
import Usuario from '../modelos/Usuario.js';

const formatear = (u) => ({
  id: u._id,
  nombre: u.nombre,
  email: u.email,
  rol: u.rol,
  activo: u.activo
});

export const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find().sort({ createdAt: -1 });
    res.json(usuarios.map(formatear));
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener usuarios.', error: error.message });
  }
};

export const crearUsuario = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    const existe = await Usuario.findOne({ email: email.toLowerCase() });
    if (existe) return res.status(400).json({ mensaje: 'Ya existe un usuario con ese correo.' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const nuevo = await Usuario.create({
      nombre,
      email: email.toLowerCase(),
      password: passwordHash,
      rol: rol || 'empleado',
      activo: true
    });

    res.status(201).json(formatear(nuevo));
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear usuario.', error: error.message });
  }
};

export const actualizarUsuario = async (req, res) => {
  try {
    const { rol, activo, nombre, email } = req.body;
    const cambios = {};
    if (rol !== undefined) cambios.rol = rol;
    if (activo !== undefined) cambios.activo = activo;
    if (nombre !== undefined) cambios.nombre = nombre;
    if (email !== undefined) cambios.email = email;

    const actualizado = await Usuario.findByIdAndUpdate(req.params.id, cambios, { new: true });
    if (!actualizado) return res.status(404).json({ mensaje: 'Usuario no encontrado.' });

    res.json(formatear(actualizado));
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar usuario.', error: error.message });
  }
};
