// =====================================================================
// Movements.jsx  -  Entradas y salidas de stock (Módulo 4)
// =====================================================================
import { useEffect, useState } from 'react'
import { listarProductos } from '../services/productService'
import { listarMovimientos, registrarMovimiento } from '../services/movementService'
import { formatoFecha } from '../utils/helpers'

// Fecha de hoy en formato yyyy-mm-dd (lo que pide <input type="date">)
const hoy = () => new Date().toISOString().slice(0, 10)

export default function Movements() {
  const [productos, setProductos] = useState([])
  const [movimientos, setMovimientos] = useState([])
  const [form, setForm] = useState({ productoId: '', tipo: 'entrada', cantidad: '', motivo: '', fecha: hoy() })
  const [error, setError] = useState('')
  const [ok, setOk] = useState('')

  const cargar = async () => {
    setProductos(await listarProductos())
    setMovimientos(await listarMovimientos())
  }
  useEffect(() => { cargar() }, [])

  const enviar = async (e) => {
    e.preventDefault()
    setError(''); setOk('')

    if (!form.productoId) return setError('Elige un producto.')
    if (!Number.isInteger(Number(form.cantidad)) || Number(form.cantidad) <= 0) {
      return setError('La cantidad debe ser un número entero mayor a 0.')
    }
    if (form.motivo.trim().length < 3) return setError('Escribe el motivo del movimiento.')

    try {
      await registrarMovimiento({
        ...form,
        cantidad: Number(form.cantidad),
        motivo: form.motivo.trim(),
        fecha: new Date(form.fecha + 'T12:00:00').toISOString(),
      })
      setOk('Movimiento registrado y stock actualizado.')
      setForm({ ...form, cantidad: '', motivo: '' })
      cargar()
    } catch (err) {
      setError(err.message)
    }
  }

  // Busca el nombre del producto a partir de su id (puede estar eliminado)
  const nombreDe = (id) => productos.find((p) => p.id === id)?.nombre ?? 'Producto eliminado'
  const productoElegido = productos.find((p) => p.id === form.productoId)

  return (
    <>
      <header className="pagina-cabecera">
        <div>
          <h1>Movimientos de stock</h1>
          <p>Registra lo que entra y sale de tu tienda.</p>
        </div>
      </header>

      <div className="grid-2">
        <div className="tarjeta">
          <h3>Nuevo movimiento</h3>
          <form onSubmit={enviar}>
            <div className="campo">
              <label>Producto</label>
              <select value={form.productoId} onChange={(e) => setForm({ ...form, productoId: e.target.value })}>
                <option value="">— Selecciona —</option>
                {productos.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
              </select>
              {productoElegido && <small>Stock actual: {productoElegido.stock}</small>}
            </div>

            <div className="selector-tipo">
              <button type="button" className={form.tipo === 'entrada' ? 'activo entrada' : ''} onClick={() => setForm({ ...form, tipo: 'entrada' })}>Entrada</button>
              <button type="button" className={form.tipo === 'salida' ? 'activo salida' : ''} onClick={() => setForm({ ...form, tipo: 'salida' })}>Salida</button>
            </div>

            <div className="fila-2">
              <div className="campo">
                <label>Cantidad</label>
                <input type="number" value={form.cantidad} onChange={(e) => setForm({ ...form, cantidad: e.target.value })} />
              </div>
              <div className="campo">
                <label>Fecha</label>
                <input type="date" value={form.fecha} max={hoy()} onChange={(e) => setForm({ ...form, fecha: e.target.value })} />
              </div>
            </div>
            <div className="campo">
              <label>Motivo</label>
              <input value={form.motivo} onChange={(e) => setForm({ ...form, motivo: e.target.value })} placeholder="Ej: Venta, compra a proveedor, producto dañado" />
            </div>

            {error && <div className="alerta error">{error}</div>}
            {ok && <div className="alerta ok">{ok}</div>}
            <button className="btn btn-primario ancho">Registrar movimiento</button>
          </form>
        </div>

        <div className="tarjeta">
          <h3>Últimos movimientos</h3>
          {movimientos.length === 0 ? <p className="vacio">Aún no hay movimientos.</p> : (
            <div className="tabla-scroll">
              <table className="tabla">
                <thead><tr><th>Fecha</th><th>Producto</th><th>Tipo</th><th>Cant.</th><th>Motivo</th></tr></thead>
                <tbody>
                  {movimientos.slice(0, 30).map((m) => (
                    <tr key={m.id}>
                      <td data-label="Fecha">{formatoFecha(m.fecha)}</td>
                      <td data-label="Producto">{nombreDe(m.productoId)}</td>
                      <td data-label="Tipo"><span className={`etiqueta ${m.tipo}`}>{m.tipo}</span></td>
                      <td data-label="Cant.">{m.cantidad}</td>
                      <td data-label="Motivo">{m.motivo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
