
import api from './api';

export async function listarMovimientos() {
  const { data } = await api.get('/movimientos');
  return data;
}

export async function registrarMovimiento({ productoId, tipo, cantidad, motivo, fecha }) {
  try {
    const { data } = await api.post('/movimientos', {
      productoId,
      tipo,
      cantidad,
      motivo,
      fecha,
    });
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.mensaje || 'Error al registrar movimiento.');
  }
}
