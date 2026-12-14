// =====================================================================
// Register.jsx  -  Registro de usuarios (Módulo 1)
// Valida la contraseña y muestra su nivel: débil / media / fuerte.
// =====================================================================
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registrarUsuario } from '../services/authService'
import { evaluarPassword } from '../utils/passwordStrength'
import AuthShell from '../components/AuthShell'
import PasswordStrength from '../components/PasswordStrength'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ nombre: '', email: '', password: '', confirmar: '' })
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  // Una sola función para actualizar cualquier campo del formulario
  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const enviar = async (e) => {
    e.preventDefault()
    setError('')

    if (form.nombre.trim().length < 3) return setError('El nombre debe tener al menos 3 letras.')
    if (evaluarPassword(form.password).nivel === 'debil') {
      return setError('La contraseña es muy débil. Usa 8+ caracteres, mayúsculas, números y símbolos.')
    }
    if (form.password !== form.confirmar) return setError('Las contraseñas no coinciden.')

    setCargando(true)
    try {
      await registrarUsuario({ nombre: form.nombre.trim(), email: form.email, password: form.password })
      navigate('/login')
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <AuthShell titulo="Crea tu cuenta" subtitulo="Tu cuenta nueva tendrá el rol de empleado.">
      <form onSubmit={enviar}>
        <div className="campo">
          <label>Nombre completo</label>
          <input name="nombre" value={form.nombre} onChange={cambiar} required />
        </div>
        <div className="campo">
          <label>Correo electrónico</label>
          <input type="email" name="email" value={form.email} onChange={cambiar} required />
        </div>
        <div className="campo">
          <label>Contraseña</label>
          <input type="password" name="password" value={form.password} onChange={cambiar} required />
          <PasswordStrength password={form.password} />
        </div>
        <div className="campo">
          <label>Repite la contraseña</label>
          <input type="password" name="confirmar" value={form.confirmar} onChange={cambiar} required />
        </div>

        {error && <div className="alerta error">{error}</div>}

        <button className="btn btn-primario ancho" disabled={cargando}>
          {cargando ? 'Creando…' : 'Registrarme'}
        </button>
      </form>
      <div className="auth-enlaces">
        <Link to="/login">Ya tengo cuenta</Link>
      </div>
    </AuthShell>
  )
}
