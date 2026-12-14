
import swaggerJsdoc from 'swagger-jsdoc';

const opciones = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API - Gestor de Inventario de Tienda Pequeña',
      version: '1.0.0',
      description: 'Endpoints RESTful de Autenticación, Productos, Movimientos, Usuarios y Registro de Accesos.'
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Servidor Local' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./rutas/*.js']
};

export const swaggerSpec = swaggerJsdoc(opciones);

