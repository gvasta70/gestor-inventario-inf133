
import { useEffect, useState } from 'react'
import { listarAccesos } from '../services/logService'
import { formatoFechaHora } from '../utils/helpers'

export default function AccessLog() {
  const [accesos, setAccesos] = useState([])
  useEffect(() => { listarAccesos().then(setAccesos) }, [])

  return (
    <>
      <header className="pagina-cabecera">
        <div>
          <h1>Registro de accesos</h1>
          <p>Historial de ingresos y salidas del sistema.</p>
        </div>
      </header>
      <div className="tarjeta">
        {accesos.length === 0 ? <p className="vacio">Todavía no hay accesos registrados.</p> : (
          <div className="tabla-scroll">
            <table className="tabla">
              <thead><tr><th>Fecha y hora</th><th>Usuario</th><th>Acción</th><th>IP</th><th>Navegador</th></tr></thead>
              <tbody>
                {accesos.map((a) => (
                  <tr key={a.id}>
                    <td data-label="Fecha">{formatoFechaHora(a.fecha)}</td>
                    <td data-label="Usuario">{a.usuario}</td>
                    <td data-label="Acción"><span className={`etiqueta ${a.accion === 'Ingreso' ? 'entrada' : 'salida'}`}>{a.accion}</span></td>
                    <td data-label="IP">{a.ip}</td>
                    <td data-label="Navegador">{a.navegador}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
