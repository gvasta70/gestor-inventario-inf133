// Barra que muestra si la contraseña es débil, media o fuerte
import { evaluarPassword } from '../utils/passwordStrength'

export default function PasswordStrength({ password }) {
  const { nivel, texto, puntos } = evaluarPassword(password)
  if (!nivel) return null
  return (
    <div className="fuerza">
      <div className="fuerza-barra">
        <div className={`fuerza-relleno ${nivel}`} style={{ width: `${(puntos / 5) * 100}%` }} />
      </div>
      <small className={`fuerza-texto ${nivel}`}>Contraseña {texto.toLowerCase()}</small>
    </div>
  )
}
