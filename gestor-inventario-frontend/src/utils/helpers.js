// Funciones pequeñas que se usan en varias pantallas

export const formatoMoneda = (n) => `Bs ${Number(n).toFixed(2)}`

export const formatoFecha = (iso) =>
  new Date(iso).toLocaleDateString('es-BO', { day: '2-digit', month: '2-digit', year: 'numeric' })

export const formatoFechaHora = (iso) =>
  new Date(iso).toLocaleString('es-BO', { dateStyle: 'short', timeStyle: 'short' })

// Detecta el navegador a partir del texto que entrega el propio navegador
export function detectarNavegador() {
  const ua = navigator.userAgent
  if (ua.includes('Edg')) return 'Microsoft Edge'
  if (ua.includes('OPR') || ua.includes('Opera')) return 'Opera'
  if (ua.includes('Chrome')) return 'Google Chrome'
  if (ua.includes('Firefox')) return 'Mozilla Firefox'
  if (ua.includes('Safari')) return 'Safari'
  return 'Desconocido'
}
