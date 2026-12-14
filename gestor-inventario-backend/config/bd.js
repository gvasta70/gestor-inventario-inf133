
import mongoose from 'mongoose';

export const conectarDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      family: 4,
      maxPoolSize: 10,                // Mantiene hasta 10 conexiones abiertas listas para usar
      minPoolSize: 2,                 // Evita reconectar desde cero en cada petición
      serverSelectionTimeoutMS: 5000, // Falla rápido si cae la red en vez de esperar 30s
      socketTimeoutMS: 45000,         // Mantiene el socket estable en redes con latencia alta
    });
    console.log('✅ Conexión exitosa a MongoDB Atlas (gvasta60 -> gestor_inventario)');
  } catch (error) {
    console.error('❌ Error al conectar con MongoDB:', error.message);
    process.exit(1);
  }
};