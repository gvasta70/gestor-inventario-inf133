// =====================================================================
// Layout.jsx  -  Menú lateral + zona de contenido (Módulo 2)
// =====================================================================
// En celular el menú se oculta y aparece con el botón de hamburguesa.
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()
  const [menuAbierto, setMenuAbierto] = useState(false)

  const salir = () => {
    logout()
    navigate('/login')
  }

  // Lista de opciones del menú. "soloAdmin" las oculta a los empleados.
  const opciones = [
    { ruta: '/', texto: 'Inicio', icono: '◧' },
    { ruta: '/productos', texto: 'Productos', icono: '▤' },
    { ruta: '/movimientos', texto: 'Movimientos', icono: '⇅' },
    { ruta: '/reportes', texto: 'Reportes', icono: '⎙' },
    { ruta: '/usuarios', texto: 'Usuarios', icono: '◉', soloAdmin: true },
    { ruta: '/accesos', texto: 'Registro de accesos', icono: '☰', soloAdmin: true },
  ].filter((o) => !o.soloAdmin || usuario.rol === 'admin')

  return (
    <div className="app">
      <button className="menu-toggle" onClick={() => setMenuAbierto(!menuAbierto)} aria-label="Abrir menú">
        ☰
      </button>

      <aside className={`sidebar ${menuAbierto ? 'abierto' : ''}`}>
        <div className="sidebar-marca">
          <span className="marca-logo">G&Y</span>
          <div>
            <strong>Gestor de Inventario</strong>
            <small>Tienda pequeña</small>
          </div>
        </div>

        <nav className="sidebar-nav">
          {opciones.map((o) => (
            <NavLink
              key={o.ruta}
              to={o.ruta}
              end={o.ruta === '/'}
              onClick={() => setMenuAbierto(false)}
              className={({ isActive }) => (isActive ? 'nav-link activo' : 'nav-link')}
            >
              <span className="nav-icono">{o.icono}</span>
              {o.texto}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-usuario">
          <div className="avatar">{usuario.nombre[0].toUpperCase()}</div>
          <div className="usuario-datos">
            <strong>{usuario.nombre}</strong>
            <small>{usuario.rol === 'admin' ? 'Administrador' : 'Empleado'}</small>
          </div>
          <button className="btn-salir" onClick={salir}>Cerrar sesión</button>
        </div>
      </aside>

      {/* Aquí se dibuja la pantalla que corresponda a la ruta */}
      <main className="contenido">
        <Outlet />
      </main>
    </div>
  )
}
