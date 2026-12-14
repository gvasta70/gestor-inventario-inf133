
import api from './api';

export async function listarProductos() {
  const { data } = await api.get('/productos');
  return data;
}

export async function crearProducto(datos) {
  try {
    const { data } = await api.post('/productos', datos);
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.mensaje || 'Error al crear producto.');
  }
}

export async function editarProducto(id, datos) {
  try {
    const { data } = await api.put(`/productos/${id}`, datos);
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.mensaje || 'Error al editar producto.');
  }
}

export async function eliminarProducto(id) {
  try {
    const { data } = await api.delete(`/productos/${id}`);
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.mensaje || 'Error al eliminar producto.');
  }
}
