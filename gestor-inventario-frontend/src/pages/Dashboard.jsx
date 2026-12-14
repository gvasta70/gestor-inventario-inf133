// =====================================================================
// Dashboard.jsx  -  Inicio con resumen y GRÁFICOS (Módulo 6)
// =====================================================================
// Usa la librería "recharts" para dibujar:
//  - Barras: stock por categoría
//  - Pastel: productos con más movimientos
import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from 'recharts'
import { listarProductos } from '../services/productService'
import { listarMovimientos } from '../services/movementService'
import { useAuth } from '../context/AuthContext'
import { formatoMoneda } from '../utils/helpers'

const COLORES = ['#0f766e', '#f2a541', '#3b6fb6', '#d64550', '#8a5fbf', '#5aa469']

export default function Dashboard() {
  const { usuario } = useAuth()
  const [productos, setProductos] = useState([])
  const [movimientos, setMovimientos] = useState([])

  useEffect(() => {
    listarProductos().then(setProductos)
    listarMovimientos().then(setMovimientos)
  }, [])

  // ---- Cálculos para las tarjetas de resumen ----
  const totalUnidades = productos.reduce((suma, p) => suma + p.stock, 0)
  const valorInventario = productos.reduce((suma, p) => suma + p.stock * p.precio, 0)
  const stockBajo = productos.filter((p) => p.stock <= 5)

  // ---- Datos para el gráfico de barras: stock sumado por categoría ----
  const porCategoria = Object.values(
    productos.reduce((acc, p) => {
      acc[p.categoria] = acc[p.categoria] || { categoria: p.categoria, stock: 0 }
      acc[p.categoria].stock += p.stock
      return acc
    }, {})
  )

  // ---- Datos para el gráfico de pastel: top 5 productos con más movimientos ----
  const conteo = {}
  movimientos.forEach((m) => { conteo[m.productoId] = (conteo[m.productoId] || 0) + 1 })
  const masMovidos = Object.entries(conteo)
    .map(([id, cantidad]) => ({ nombre: productos.find((p) => p.id === id)?.nombre ?? 'Eliminado', cantidad }))
    .sort((a, b) => b.cantidad - a.cantidad)
    .slice(0, 5)

  return (
    <>
      <header className="pagina-cabecera">
        <div>
          <h1>Hola, {usuario.nombre} </h1>
          <p>Así va tu inventario hoy.</p>
        </div>
      </header>

      <div className="resumen">
        <div className="dato"><span>Productos</span><strong>{productos.length}</strong></div>
        <div className="dato"><span>Unidades en stock</span><strong>{totalUnidades}</strong></div>
        <div className="dato"><span>Valor del inventario</span><strong>{formatoMoneda(valorInventario)}</strong></div>
        <div className="dato alerta-dato"><span>Con stock bajo (≤ 5)</span><strong>{stockBajo.length}</strong></div>
      </div>

      <div className="grid-2">
        <div className="tarjeta">
          <h3>Stock por categoría</h3>
          <div className="grafico">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={porCategoria}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="categoria" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="stock" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="tarjeta">
          <h3>Productos con más movimientos</h3>
          {masMovidos.length === 0 ? <p className="vacio">Registra movimientos para ver este gráfico.</p> : (
            <div className="grafico">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={masMovidos} dataKey="cantidad" nameKey="nombre" outerRadius={95} label>
                    {masMovidos.map((_, i) => <Cell key={i} fill={COLORES[i % COLORES.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {stockBajo.length > 0 && (
        <div className="tarjeta">
          <h3>Conviene reponer</h3>
          <ul className="lista-reponer">
            {stockBajo.map((p) => (
              <li key={p.id}><span>{p.nombre}</span><span className="stock-bajo">{p.stock} unidades</span></li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
