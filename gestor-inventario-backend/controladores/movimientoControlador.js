import Movimiento from '../modelos/Movimiento.js';
import Producto from '../modelos/Producto.js';

export const obtenerMovimientos = async (req, res) => {
  try {
    const movimientos = await Movimiento.find().sort({ fecha: -1 });
    res.json(
      movimientos.map((m) => ({
        id: m._id,
        productoId: m.producto,
        tipo: m.tipo,
        cantidad: m.cantidad,
        motivo: m.motivo,
        fecha: m.fecha
      }))
    );
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al listar movimientos.', error: error.message });
  }
};

export const registrarMovimiento = async (req, res) => {
  try {
    const { productoId, tipo, cantidad, motivo, fecha } = req.body;
    const cant = Number(cantidad);

    const producto = await Producto.findById(productoId);
    if (!producto || producto.eliminado) {
      return res.status(404).json({ mensaje: 'El producto no existe.' });
    }

    if (tipo === 'salida' && cant > producto.stock) {
      return res.status(400).json({ mensaje: `Stock insuficiente. Solo quedan ${producto.stock} unidades.` });
    }

    producto.stock = tipo === 'entrada' ? producto.stock + cant : producto.stock - cant;
    await producto.save();

    const nuevo = await Movimiento.create({
      producto: producto._id,
      usuario: req.usuario._id,
      tipo,
      cantidad: cant,
      motivo,
      fecha: fecha || new Date()
    });

    res.status(201).json({
      id: nuevo._id,
      productoId: nuevo.producto,
      tipo: nuevo.tipo,
      cantidad: nuevo.cantidad,
      motivo: nuevo.motivo,
      fecha: nuevo.fecha
    });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al registrar movimiento.', error: error.message });
  }
};
