
import { createContext, useContext, useState } from 'react'
import { iniciarSesion, cerrarSesion, obtenerSesion } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(obtenerSesion())

  const login = async (email, password, captchaToken) => {
    const sesion = await iniciarSesion(email, password, captchaToken)
    setUsuario(sesion)
  }

  const logout = () => {
    cerrarSesion()
    setUsuario(null)
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)