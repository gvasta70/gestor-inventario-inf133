// =====================================================================
// passwordStrength.js  -  Calcula si una contraseña es débil, media o fuerte
// =====================================================================
// Suma un punto por cada regla que cumple:
// 8 o más caracteres, mayúscula, minúscula, número y símbolo.
export function evaluarPassword(password) {
  let puntos = 0
  if (password.length >= 8) puntos++
  if (/[A-Z]/.test(password)) puntos++
  if (/[a-z]/.test(password)) puntos++
  if (/[0-9]/.test(password)) puntos++
  if (/[^A-Za-z0-9]/.test(password)) puntos++

  if (password.length === 0) return { nivel: '', texto: '', puntos: 0 }
  if (puntos <= 2) return { nivel: 'debil', texto: 'Débil', puntos }
  if (puntos <= 4) return { nivel: 'media', texto: 'Media', puntos }
  return { nivel: 'fuerte', texto: 'Fuerte', puntos }
}
