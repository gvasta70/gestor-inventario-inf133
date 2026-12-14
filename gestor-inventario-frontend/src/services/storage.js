

export function leer(clave, valorPorDefecto = []) {
  try {
    const texto = localStorage.getItem(clave)
    return texto ? JSON.parse(texto) : valorPorDefecto
  } catch {
    return valorPorDefecto
  }
}

export function guardar(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor))
}

// Genera un id único simple (en MongoDB el id lo crea la base de datos)
export function nuevoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

// Simula la espera de una respuesta del servidor
export const esperar = (ms = 200) => new Promise((r) => setTimeout(r, ms))
