
import api from './api';

// ---- Bloqueo por intentos fallidos (sincronizado con respuesta del servidor) ----
function leerBloqueos() {
  try {
    return JSON.parse(sessionStorage.getItem('bloqueos') || '{}');
  } catch {
    return {};
  }
}

export function segundosRestantesBloqueo(email) {
  if (!email) return 0;
  const dato = leerBloqueos()[email.toLowerCase()];
  if (!dato || !dato.hasta) return 0;
  const restante = Math.ceil((dato.hasta - Date.now()) / 1000);
  return restante > 0 ? restante : 0;
}

function guardarBloqueoLocal(email, segundos) {
  const bloqueos = leerBloqueos();
  bloqueos[email.toLowerCase()] = { hasta: Date.now() + segundos * 1000 };
  sessionStorage.setItem('bloqueos', JSON.stringify(bloqueos));
}

function limpiarBloqueoLocal(email) {
  const bloqueos = leerBloqueos();
  delete bloqueos[email.toLowerCase()];
  sessionStorage.setItem('bloqueos', JSON.stringify(bloqueos));
}

// ---- Login ----
export async function iniciarSesion(email, password, captchaToken) {
  if (segundosRestantesBloqueo(email) > 0) {
    throw new Error(`Cuenta bloqueada. Intenta en ${segundosRestantesBloqueo(email)} segundos.`);
  }

  try {
    const { data } = await api.post('/auth/login', {
      email,
      password,
      captchaToken,
    });

    limpiarBloqueoLocal(email);
    sessionStorage.setItem('token', data.token);
    sessionStorage.setItem('sesion', JSON.stringify(data.usuario));
    return data.usuario;
  } catch (err) {
    const resp = err.response?.data;
    if (resp?.segundosBloqueo) {
      guardarBloqueoLocal(email, resp.segundosBloqueo);
    }
    throw new Error(resp?.mensaje || 'Error al iniciar sesión con el servidor.');
  }
}

export async function cerrarSesion() {
  try {
    await api.post('/auth/logout');
  } catch {
    // Si el token expiró, igual limpiamos sesión local
  } finally {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('sesion');
  }
}

export function obtenerSesion() {
  const texto = sessionStorage.getItem('sesion');
  return texto ? JSON.parse(texto) : null;
}

// ---- Registro ----
export async function registrarUsuario({ nombre, email, password }) {
  try {
    const { data } = await api.post('/auth/register', { nombre, email, password });
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.mensaje || 'Error al registrar usuario.');
  }
}

// ---- Recuperar contraseña ----
export async function recuperarPassword(email, nuevaPassword) {
  try {
    const { data } = await api.post('/auth/recuperar', { email, nuevaPassword });
    limpiarBloqueoLocal(email);
    return data;
  } catch (err) {
    throw new Error(err.response?.data?.mensaje || 'Error al actualizar la contraseña.');
  }
}