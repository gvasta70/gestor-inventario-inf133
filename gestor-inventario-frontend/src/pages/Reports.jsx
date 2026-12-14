// =====================================================================
// Reports.jsx  -  Reportes en PDF (Módulo 5)
// =====================================================================
// Usa "jspdf" (crea el PDF) y "jspdf-autotable" (dibuja tablas en él).
// El PDF se genera en el navegador. Más adelante se puede generar en el
// back end y descargarlo con GET /api/reportes/inventario
import { useState } from 'react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { listarProductos } from '../services/productService'
import { listarMovimientos } from '../services/movementService'
import { formatoFecha, formatoMoneda } from '../utils/helpers'

export default function Reports() {
  const [fecha, setFecha] = useState(new Date().toISOString().slice(0, 10))
  const [mensaje, setMensaje] = useState('')

  // Dibuja el título y la fecha de generación en la parte de arriba del PDF
  const encabezado = (doc, titulo) => {
    doc.setFontSize(18)
    doc.text(titulo, 14, 20)
    doc.setFontSize(10)
    doc.text(`Generado el ${new Date().toLocaleString('es-BO')}`, 14, 27)
  }

  const reporteInventario = async () => {
    const productos = await listarProductos()
    const doc = new jsPDF()
    encabezado(doc, 'Inventario actual')

    autoTable(doc, {
      startY: 33,
      head: [['Producto', 'Categoría', 'Precio', 'Stock', 'Valor']],
      body: productos.map((p) => [p.nombre, p.categoria, formatoMoneda(p.precio), p.stock, formatoMoneda(p.precio * p.stock)]),
      headStyles: { fillColor: [15, 118, 110] },
    })
    const total = productos.reduce((s, p) => s + p.precio * p.stock, 0)
    doc.text(`Valor total del inventario: ${formatoMoneda(total)}`, 14, doc.lastAutoTable.finalY + 10)
    doc.save('inventario-actual.pdf')
    setMensaje('PDF de inventario descargado.')
  }

  const reporteMovimientos = async () => {
    const [productos, movimientos] = await Promise.all([listarProductos(), listarMovimientos()])
    // Nos quedamos solo con los movimientos de la fecha elegida (yyyy-mm-dd)
    const delDia = movimientos.filter((m) => m.fecha.slice(0, 10) === fecha)
    if (delDia.length === 0) return setMensaje('No hay movimientos en esa fecha.')

    const doc = new jsPDF()
    encabezado(doc, `Movimientos del ${formatoFecha(fecha + 'T12:00:00')}`)
    autoTable(doc, {
      startY: 33,
      head: [['Producto', 'Tipo', 'Cantidad', 'Motivo']],
      body: delDia.map((m) => [
        productos.find((p) => p.id === m.productoId)?.nombre ?? 'Eliminado', m.tipo, m.cantidad, m.motivo,
      ]),
      headStyles: { fillColor: [15, 118, 110] },
    })
    doc.save(`movimientos-${fecha}.pdf`)
    setMensaje('PDF de movimientos descargado.')
  }

  return (
    <>
      <header className="pagina-cabecera">
        <div>
          <h1>Reportes</h1>
          <p>Descarga la información de tu tienda en PDF.</p>
        </div>
      </header>

      <div className="grid-2">
        <div className="tarjeta">
          <h3>Inventario actual</h3>
          <p className="texto-suave">Lista de todos los productos con su stock y su valor.</p>
          <button className="btn btn-primario" onClick={reporteInventario}>Descargar PDF</button>
        </div>
        <div className="tarjeta">
          <h3>Movimientos de un día</h3>
          <p className="texto-suave">Entradas y salidas registradas en la fecha elegida.</p>
          <div className="campo">
            <label>Fecha</label>
            <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>
          <button className="btn btn-primario" onClick={reporteMovimientos}>Descargar PDF</button>
        </div>
      </div>
      {mensaje && <div className="alerta ok">{mensaje}</div>}
    </>
  )
}
