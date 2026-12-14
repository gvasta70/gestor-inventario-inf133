
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Movements from './pages/Movements'
import Reports from './pages/Reports'
import Users from './pages/Users'
import AccessLog from './pages/AccessLog'

export default function App() {
  return (
    <Routes>
      {/* Pantallas públicas */}
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />
      <Route path="/recuperar" element={<ForgotPassword />} />

      {/* Pantallas privadas: dentro del Layout (menú lateral) */}
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/productos" element={<Products />} />
        <Route path="/movimientos" element={<Movements />} />
        <Route path="/reportes" element={<Reports />} />
        <Route path="/usuarios" element={<ProtectedRoute soloAdmin><Users /></ProtectedRoute>} />
        <Route path="/accesos" element={<ProtectedRoute soloAdmin><AccessLog /></ProtectedRoute>} />
      </Route>

      {/* Cualquier otra dirección vuelve al inicio */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
