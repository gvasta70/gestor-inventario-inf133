import LogAcceso from '../modelos/LogAcceso.js';

export const obtenerLogs = async (req, res) => {
  try {
    const logs = await LogAcceso.find().sort({ fecha: -1 }).limit(200);
    res.json(
      logs.map((l) => ({
        id: l._id,
        usuario: l.usuario,
        accion: l.accion,
        ip: l.ip,
        navegador: l.navegador,
        fecha: l.fecha
      }))
    );
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al listar registros de acceso.', error: error.message });
  }
};
