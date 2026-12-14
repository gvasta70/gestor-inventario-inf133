
import api from './api';

export async function listarUsuarios() {
  const { data } = await api.get('/usuarios');
  return data;
}

export async function crearUsuario({ nombre, email, password, rol }) {
  try {
    const { data } = await api.post('/usuarios', { nombre, email, password, rol });
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.mensaje || 'Error al crear usuario.');
  }
}

export async function cambiarRol(id, rol) {
  try {
    const { data } = await api.put(`/usuarios/${id}`, { rol });
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.mensaje || 'Error al cambiar rol.');
  }
}

export async function cambiarEstado(id, activo) {
  try {
    const { data } = await api.put(`/usuarios/${id}`, { activo });
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.mensaje || 'Error al cambiar estado.');
  }
}
