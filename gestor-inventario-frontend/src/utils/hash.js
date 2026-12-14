// =====================================================================
// hash.js  -  "Encripta" la contraseña antes de guardarla
// =====================================================================
// Usamos SHA-256, que viene incluido en el navegador.
// PARA EXPLICAR AL DOCENTE: esto es solo para la demo del front end.
// En el back end real se usa la librería bcrypt, que es más segura.
export async function hashPassword(texto) {
  const datos = new TextEncoder().encode(texto)
  const resumen = await crypto.subtle.digest('SHA-256', datos)
  return Array.from(new Uint8Array(resumen))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}
