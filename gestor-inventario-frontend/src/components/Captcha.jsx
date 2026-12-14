// =====================================================================
// Captcha.jsx  -  CAPTCHA simple de suma
// =====================================================================
// Muestra una suma (ej: 4 + 7). El padre recibe, mediante "onCambio",
// si el usuario ya respondió bien. En producción se puede cambiar por
// Google reCAPTCHA sin tocar el resto del login.
import { useState, useEffect } from 'react'

const generar = () => ({ a: Math.floor(Math.random() * 9) + 1, b: Math.floor(Math.random() * 9) + 1 })

export default function Captcha({ onCambio, reiniciar }) {
  const [numeros, setNumeros] = useState(generar)
  const [respuesta, setRespuesta] = useState('')

  // Cada vez que "reiniciar" cambia, se genera una suma nueva
  useEffect(() => {
    setNumeros(generar())
    setRespuesta('')
    onCambio(false)
  }, [reiniciar])

  const alEscribir = (e) => {
    setRespuesta(e.target.value)
    onCambio(Number(e.target.value) === numeros.a + numeros.b)
  }

  return (
    <div className="campo">
      <label>Verificación: ¿cuánto es {numeros.a} + {numeros.b}?</label>
      <input type="number" value={respuesta} onChange={alEscribir} placeholder="Tu respuesta" />
    </div>
  )
}
