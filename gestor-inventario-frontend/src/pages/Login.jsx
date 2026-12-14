// =====================================================================
// Login.jsx  -  Inicio de sesión (Módulo 1)
// Incluye: CAPTCHA Cloudflare Turnstile, máximo 3 intentos y bloqueo temporal.
// =====================================================================
import { useState, useEffect, useRef } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Turnstile } from '@marsidev/react-turnstile'
import { useAuth } from '../context/AuthContext'
import { segundosRestantesBloqueo } from '../services/authService'
import AuthShell from '../components/AuthShell'

export default function Login() {
  const { usuario, login } = useAuth()
  const navigate = useNavigate()
  const turnstileRef = useRef(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const [segundosBloqueo, setSegundosBloqueo] = useState(0)

  useEffect(() => {
    const reloj = setInterval(() => {
      setSegundosBloqueo(email ? segundosRestantesBloqueo(email) : 0)
    }, 1000)
    return () => clearInterval(reloj)
  }, [email])

  if (usuario) return <Navigate to="/" replace />

  const enviar = async (e) => {
    e.preventDefault()
    setError('')
    if (!captchaToken) return setError('Completa la verificación de seguridad de Cloudflare.')

    setCargando(true)
    try {
      await login(email, password, captchaToken)
      navigate('/')
    } catch (err) {
      setError(err.message)
      setSegundosBloqueo(segundosRestantesBloqueo(email))
      setCaptchaToken('')
      turnstileRef.current?.reset() 
      setPassword('')
    } finally {
      setCargando(false)
    }
  }

  const bloqueado = segundosBloqueo > 0

  return (
    <AuthShell titulo="Bienvenido de nuevo" subtitulo="Ingresa con tu cuenta para continuar.">
      <form onSubmit={enviar}>
        <div className="campo">
          <label>Correo electrónico</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@tienda.com"
            required
          />
        </div>
        <div className="campo">
          <label>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Tu contraseña"
            required
          />
        </div>

        <div style={{ margin: '14px 0', display: 'flex', justifyContent: 'center' }}>
          <Turnstile
            ref={turnstileRef}
            siteKey="1x00000000000000000000AA"
            onSuccess={(token) => setCaptchaToken(token)}
            onExpire={() => setCaptchaToken('')}
          />
        </div>

        {error && <div className="alerta error">{error}</div>}
        {bloqueado && <div className="alerta aviso">Podrás intentar de nuevo en {segundosBloqueo} s.</div>}

        <button className="btn btn-primario ancho" disabled={cargando || bloqueado}>
          {cargando ? 'Verificando…' : 'Ingresar'}
        </button>
      </form>

      <div className="auth-enlaces">
        <Link to="/recuperar">Olvidé mi contraseña</Link>
        <Link to="/registro">Crear una cuenta</Link>
      </div>

      <div className="demo-datos">
        <strong>Cuentas de prueba</strong>
        <span>Admin: admin@tienda.com / Admin123!</span>
        <span>Empleado: empleado@tienda.com / Empleado123!</span>
      </div>
    </AuthShell>
  )
}