import mongoose from 'mongoose';

const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  categoria: { type: String, required: true, trim: true },
  precio: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },
  eliminado: { type: Boolean, default: false } // Eliminación lógica
}, { timestamps: true });

export default mongoose.model('Producto', productoSchema);
