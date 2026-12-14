// =====================================================================
// Products.jsx  -  Gestión de productos (Módulo 3)
// Crear, ver, editar y eliminar (eliminación lógica) con validaciones.
// =====================================================================
import { useEffect, useState } from 'react'
import { listarProductos, crearProducto, editarProducto, eliminarProducto } from '../services/productService'
import { formatoMoneda } from '../utils/helpers'
import Modal from '../components/Modal'

const CATEGORIAS = ['Abarrotes', 'Lácteos', 'Bebidas', 'Limpieza', 'Snacks', 'Galletas', 'Queque', 'Otros']
const VACIO = { nombre: '', categoria: CATEGORIAS[0], precio: '', stock: '' }

export default function Products() {
  const [productos, setProductos] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [filtroCategoria, setFiltroCategoria] = useState('Todas')
  const [filtroStock, setFiltroStock] = useState('Todos')
  const [cargando, setCargando] = useState(true)
  const [modal, setModal] = useState(null) // null = cerrado, 'nuevo' o el producto a editar
  const [form, setForm] = useState(VACIO)
  const [errores, setErrores] = useState({})

  const cargar = async () => {
    setProductos(await listarProductos())
    setCargando(false)
  }
  // useEffect con [] se ejecuta una sola vez, al abrir la pantalla
  useEffect(() => { cargar() }, [])

  const abrirNuevo = () => { setForm(VACIO); setErrores({}); setModal('nuevo') }
  const abrirEditar = (p) => { setForm({ ...p }); setErrores({}); setModal(p) }

  // Devuelve un objeto con los errores de cada campo (vacío = todo bien)
  const validar = () => {
    const e = {}
    if (form.nombre.trim().length < 3) e.nombre = 'Mínimo 3 caracteres.'
    if (!form.categoria) e.categoria = 'Elige una categoría.'
    if (form.precio === '' || Number(form.precio) <= 0) e.precio = 'El precio debe ser mayor a 0.'
    if (form.stock === '' || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
      e.stock = 'El stock debe ser un número entero (0 o más).'
    }
    return e
  }

  const guardarProducto = async (ev) => {
    ev.preventDefault()
    const e = validar()
    setErrores(e)
    if (Object.keys(e).length > 0) return

    const datos = {
      nombre: form.nombre.trim(), categoria: form.categoria,
      precio: Number(form.precio), stock: Number(form.stock),
    }
    if (modal === 'nuevo') await crearProducto(datos)
    else await editarProducto(modal.id, datos)
    setModal(null)
    cargar()
  }

  const borrar = async (p) => {
    if (window.confirm(`¿Eliminar "${p.nombre}"?`)) {
      await eliminarProducto(p.id)
      cargar()
    }
  }

  const filtrados = productos.filter((p) => {
    const coincideTexto = (p.nombre + p.categoria).toLowerCase().includes(busqueda.toLowerCase())
    const coincideCategoria = filtroCategoria === 'Todas' || p.categoria === filtroCategoria
    const coincideStock =
      filtroStock === 'Todos' ||
      (filtroStock === 'Bajo' && p.stock > 0 && p.stock <= 5) ||
      (filtroStock === 'Disponible' && p.stock > 5) ||
      (filtroStock === 'Agotado' && p.stock === 0)

    return coincideTexto && coincideCategoria && coincideStock
  })

  return (
    <>
      <header className="pagina-cabecera">
        <div>
          <h1>Productos</h1>
          <p>{productos.length} productos registrados</p>
        </div>
        <button className="btn btn-primario" onClick={abrirNuevo}>+ Nuevo producto</button>
      </header>

      <div className="tarjeta">
        <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <input
            className="buscador"
            style={{ flex: 1, minWidth: '220px', marginBottom: 0 }}
            placeholder="Buscar por nombre o categoría…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <select
            className="buscador"
            style={{ width: 'auto', marginBottom: 0 }}
            value={filtroCategoria}
            onChange={(e) => setFiltroCategoria(e.target.value)}
          >
            <option value="Todas">Todas las categorías</option>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            className="buscador"
            style={{ width: 'auto', marginBottom: 0 }}
            value={filtroStock}
            onChange={(e) => setFiltroStock(e.target.value)}
          >
            <option value="Todos">Todo el stock</option>
            <option value="Disponible">Disponible (&gt; 5)</option>
            <option value="Bajo">Stock bajo (1 - 5)</option>
            <option value="Agotado">Agotado (0)</option>
          </select>
        </div>

        {cargando ? <p className="vacio">Cargando…</p> : filtrados.length === 0 ? (
          <p className="vacio">No hay productos para mostrar. Crea el primero con «Nuevo producto».</p>
        ) : (
          <div className="tabla-scroll">
            <table className="tabla">
              <thead>
                <tr><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th><th></th></tr>
              </thead>
              <tbody>
                {filtrados.map((p) => (
                  <tr key={p.id}>
                    <td data-label="Producto"><strong>{p.nombre}</strong></td>
                    <td data-label="Categoría"><span className="etiqueta">{p.categoria}</span></td>
                    <td data-label="Precio">{formatoMoneda(p.precio)}</td>
                    <td data-label="Stock">
                      <span className={p.stock <= 5 ? 'stock-bajo' : ''}>{p.stock}</span>
                    </td>
                    <td className="acciones">
                      <button className="btn btn-suave" onClick={() => abrirEditar(p)}>Editar</button>
                      <button className="btn btn-peligro" onClick={() => borrar(p)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <Modal titulo={modal === 'nuevo' ? 'Nuevo producto' : 'Editar producto'} onCerrar={() => setModal(null)}>
          <form onSubmit={guardarProducto} noValidate>
            <div className="campo">
              <label>Nombre</label>
              <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
              {errores.nombre && <small className="error-texto">{errores.nombre}</small>}
            </div>
            <div className="campo">
              <label>Categoría</label>
              <select value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })}>
                {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="fila-2">
              <div className="campo">
                <label>Precio (Bs)</label>
                <input type="number" step="0.01" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} />
                {errores.precio && <small className="error-texto">{errores.precio}</small>}
              </div>
              <div className="campo">
                <label>Stock</label>
                <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                {errores.stock && <small className="error-texto">{errores.stock}</small>}
              </div>
            </div>
            <div className="modal-pie">
              <button type="button" className="btn btn-suave" onClick={() => setModal(null)}>Cancelar</button>
              <button className="btn btn-primario">Guardar</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  )
}