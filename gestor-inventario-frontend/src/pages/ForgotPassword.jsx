// =====================================================================
// ForgotPassword.jsx  -  "Olvidé mi contraseña" (Módulo 1)
// =====================================================================
// SIMULACIÓN: aquí se pide el correo y la nueva contraseña directamente.
// Con el back end real: se envía un correo con un enlace temporal y
// ahí se escribe la nueva contraseña.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { recuperarPassword } from '../services/authService'
import { evaluarPassword } from '../utils/passwordStrength'
import AuthShell from '../components/AuthShell'
import PasswordStrength from '../components/PasswordStrength'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [listo, setListo] = useState(false)

  const enviar = async (e) => {
    e.preventDefault()
    setError('')
    if (evaluarPassword(password).nivel === 'debil') return setError('La nueva contraseña es muy débil.')
    try {
      await recuperarPassword(email, password)
      setListo(true)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <AuthShell titulo="Recupera tu acceso" subtitulo="Escribe tu correo y elige una contraseña nueva.">
      {listo ? (
        <>
          <div className="alerta ok">Contraseña actualizada. Ya puedes ingresar.</div>
          <Link className="btn btn-primario ancho" to="/login">Ir al login</Link>
        </>
      ) : (
        <form onSubmit={enviar}>
          <div className="campo">
            <label>Correo electrónico</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="campo">
            <label>Nueva contraseña</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <PasswordStrength password={password} />
          </div>
          {error && <div className="alerta error">{error}</div>}
          <button className="btn btn-primario ancho">Cambiar contraseña</button>
          <div className="auth-enlaces"><Link to="/login">Volver al login</Link></div>
        </form>
      )}
    </AuthShell>
  )
}
