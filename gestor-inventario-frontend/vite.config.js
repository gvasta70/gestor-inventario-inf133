import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración de Vite (el "motor" que arranca y compila el proyecto React)
export default defineConfig({
  plugins: [react()],
})
