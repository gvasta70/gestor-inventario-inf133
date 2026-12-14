import Producto from '../modelos/Producto.js';

const formatear = (p) => ({
  id: p._id,
  nombre: p.nombre,
  categoria: p.categoria,
  precio: p.precio,
  stock: p.stock,
  eliminado: p.eliminado
});

export const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.find({ eliminado: false }).sort({ createdAt: -1 });
    res.json(productos.map(formatear));
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al listar productos.', error: error.message });
  }
};

export const crearProducto = async (req, res) => {
  try {
    const { nombre, categoria, precio, stock } = req.body;
    const nuevo = await Producto.create({ nombre, categoria, precio, stock, eliminado: false });
    res.status(201).json(formatear(nuevo));
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear producto.', error: error.message });
  }
};

export const actualizarProducto = async (req, res) => {
  try {
    const { nombre, categoria, precio, stock } = req.body;
    const actualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      { nombre, categoria, precio, stock },
      { new: true }
    );
    if (!actualizado) return res.status(404).json({ mensaje: 'Producto no encontrado.' });
    res.json(formatear(actualizado));
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar producto.', error: error.message });
  }
};

export const eliminarProducto = async (req, res) => {
  try {
    // Eliminación lógica
    const eliminado = await Producto.findByIdAndUpdate(
      req.params.id,
      { eliminado: true },
      { new: true }
    );
    if (!eliminado) return res.status(404).json({ mensaje: 'Producto no encontrado.' });
    res.json({ mensaje: 'Producto eliminado lógicamente.' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar producto.', error: error.message });
  }
};
