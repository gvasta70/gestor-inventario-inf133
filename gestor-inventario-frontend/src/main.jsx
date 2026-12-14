// Punto de entrada: aquí React "se pega" al <div id="root"> del index.html
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { cargarDatosIniciales } from './services/seed'
import './styles/index.css'

// Primero cargamos los datos de ejemplo y luego mostramos la app
cargarDatosIniciales().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </React.StrictMode>
  )
})
