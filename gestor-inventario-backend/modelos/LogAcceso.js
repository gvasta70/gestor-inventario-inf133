import mongoose from 'mongoose';

const logAccesoSchema = new mongoose.Schema({
  usuario: { type: String, required: true }, // Correo del usuario
  accion: { type: String, enum: ['Ingreso', 'Salida'], required: true },
  ip: { type: String, required: true },
  navegador: { type: String, default: 'Desconocido' },
  fecha: { type: Date, default: Date.now }
});

export default mongoose.model('LogAcceso', logAccesoSchema);
