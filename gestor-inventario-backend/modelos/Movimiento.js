import mongoose from 'mongoose';

const movimientoSchema = new mongoose.Schema({
  producto: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto', required: true },
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  tipo: { type: String, enum: ['entrada', 'salida'], required: true },
  cantidad: { type: Number, required: true, min: 1 },
  motivo: { type: String, trim: true, default: 'Movimiento general' },
  fecha: { type: Date, default: Date.now }
});

export default mongoose.model('Movimiento', movimientoSchema);
