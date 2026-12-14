
import { leer, guardar } from './storage'
import { hashPassword } from '../utils/hash'

export async function cargarDatosIniciales() {
  // Solo se ejecuta la primera vez (si no hay usuarios guardados)
  if (leer('usuarios').length > 0) return

  const hoy = new Date()
  const hace = (dias) => new Date(hoy.getTime() - dias * 86400000).toISOString()

  guardar('usuarios', [
    {
      id: 'u1', nombre: 'Administrador', email: 'admin@tienda.com',
      password: await hashPassword('Admin123!'), rol: 'admin', activo: true,
    },
    {
      id: 'u2', nombre: 'Empleado Demo', email: 'empleado@tienda.com',
      password: await hashPassword('Empleado123!'), rol: 'empleado', activo: true,
    },
  ])

  guardar('productos', [
    { id: 'p1', nombre: 'Arroz 1kg', categoria: 'Abarrotes', precio: 8.5, stock: 40, eliminado: false },
    { id: 'p2', nombre: 'Aceite 1L', categoria: 'Abarrotes', precio: 15, stock: 8, eliminado: false },
    { id: 'p3', nombre: 'Leche 1L', categoria: 'Lácteos', precio: 7, stock: 25, eliminado: false },
    { id: 'p4', nombre: 'Yogurt natural', categoria: 'Lácteos', precio: 6, stock: 4, eliminado: false },
    { id: 'p5', nombre: 'Gaseosa 2L', categoria: 'Bebidas', precio: 12, stock: 30, eliminado: false },
    { id: 'p6', nombre: 'Agua 600ml', categoria: 'Bebidas', precio: 3, stock: 60, eliminado: false },
    { id: 'p7', nombre: 'Jabón de tocador', categoria: 'Limpieza', precio: 4.5, stock: 18, eliminado: false },
    { id: 'p8', nombre: 'Detergente 1kg', categoria: 'Limpieza', precio: 22, stock: 12, eliminado: false },
  ])

  guardar('movimientos', [
    { id: 'm1', productoId: 'p1', tipo: 'entrada', cantidad: 50, motivo: 'Compra a proveedor', fecha: hace(6) },
    { id: 'm2', productoId: 'p1', tipo: 'salida', cantidad: 10, motivo: 'Venta', fecha: hace(4) },
    { id: 'm3', productoId: 'p3', tipo: 'entrada', cantidad: 30, motivo: 'Compra a proveedor', fecha: hace(3) },
    { id: 'm4', productoId: 'p3', tipo: 'salida', cantidad: 5, motivo: 'Venta', fecha: hace(2) },
    { id: 'm5', productoId: 'p5', tipo: 'salida', cantidad: 6, motivo: 'Venta', fecha: hace(1) },
    { id: 'm6', productoId: 'p2', tipo: 'salida', cantidad: 4, motivo: 'Venta', fecha: hace(1) },
    { id: 'm7', productoId: 'p6', tipo: 'entrada', cantidad: 40, motivo: 'Compra a proveedor', fecha: hace(0) },
  ])

  guardar('accesos', [])
}
