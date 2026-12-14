
import api from './api';

export async function listarAccesos() {
  const { data } = await api.get('/logs');
  return data;
}
