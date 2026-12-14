
import { useEffect, useState } from 'react'
import { listarUsuarios, crearUsuario, cambiarRol, cambiarEstado } from '../services/userService'
import { evaluarPassword } from '../utils/passwordStrength'
import { useAuth } from '../context/AuthContext'
import Modal from '../components/Modal'
import PasswordStrength from '../components/PasswordStrength'

const VACIO = { nombre: '', email: '', password: '', rol: 'empleado' }

export default function Users() {
  const { usuario: yo } = useAuth()
  const [usuarios, setUsuarios] = useState([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(VACIO)
  const [error, setError] = useState('')

  const cargar = async () => setUsuarios(await listarUsuarios())
  useEffect(() => { cargar() }, [])

  const guardar = async (e) => {
    e.preventDefault()
    setError('')
    if (form.nombre.trim().length < 3) return setError('El nombre debe tener al menos 3 letras.')
    if (evaluarPassword(form.password).nivel === 'debil') return setError('La contraseña es muy débil.')
    try {
      await crearUsuario({ ...form, nombre: form.nombre.trim() })
      setModal(false)
      setForm(VACIO)
      cargar()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <header className="pagina-cabecera">
        <div>
          <h1>Usuarios</h1>
          <p>Controla quién puede entrar y qué puede hacer.</p>
        </div>
        <button className="btn btn-primario" onClick={() => { setError(''); setModal(true) }}>+ Nuevo usuario</button>
      </header>

      <div className="tarjeta">
        <div className="tabla-scroll">
          <table className="tabla">
            <thead><tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th></tr></thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td data-label="Nombre"><strong>{u.nombre}</strong></td>
                  <td data-label="Correo">{u.email}</td>
                  <td data-label="Rol">
                    {/* Un admin no puede cambiarse el rol a sí mismo (evita quedarse sin admin) */}
                    <select value={u.rol} disabled={u.id === yo.id} onChange={async (e) => { await cambiarRol(u.id, e.target.value); cargar() }}>
                      <option value="admin">Administrador</option>
                      <option value="empleado">Empleado</option>
                    </select>
                  </td>
                  <td data-label="Estado">
                    <button
                      className={`btn ${u.activo ? 'btn-suave' : 'btn-peligro'}`}
                      disabled={u.id === yo.id}
                      onClick={async () => { await cambiarEstado(u.id, !u.activo); cargar() }}
                    >
                      {u.activo ? 'Activo' : 'Desactivado'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <Modal titulo="Nuevo usuario" onCerrar={() => setModal(false)}>
          <form onSubmit={guardar}>
            <div className="campo"><label>Nombre</label>
              <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required /></div>
            <div className="campo"><label>Correo</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
            <div className="campo"><label>Contraseña</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              <PasswordStrength password={form.password} /></div>
            <div className="campo"><label>Rol</label>
              <select value={form.rol} onChange={(e) => setForm({ ...form, rol: e.target.value })}>
                <option value="empleado">Empleado</option>
                <option value="admin">Administrador</option>
              </select></div>
            {error && <div className="alerta error">{error}</div>}
            <div className="modal-pie">
              <button type="button" className="btn btn-suave" onClick={() => setModal(false)}>Cancelar</button>
              <button className="btn btn-primario">Crear usuario</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}
