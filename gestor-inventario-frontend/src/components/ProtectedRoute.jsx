// =====================================================================
// ProtectedRoute.jsx  -  Protege pantallas privadas
// =====================================================================
// - Si no hay sesión  -> manda al login
// - Si la pantalla es solo para admin y el usuario es empleado -> al inicio
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, soloAdmin = false }) {
  const { usuario } = useAuth()
  if (!usuario) return <Navigate to="/login" replace />
  if (soloAdmin && usuario.rol !== 'admin') return <Navigate to="/" replace />
  return children
}
