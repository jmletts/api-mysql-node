
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import clienteRoutes from './routes/cliente.routes';
import facturaRoutes from './routes/factura.routes';
import { sequelize } from './config/database';
import './models'; // Importar modelos y relaciones

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/clientes', clienteRoutes);
app.use('/api/facturas', facturaRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API de Clientes y Facturas funcionando correctamente' });
});

// Conexión a la base de datos y arranque del servidor
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a la base de datos establecida correctamente');
    
    await sequelize.sync({ alter: true });
    console.log('✅ Modelos sincronizados');
    
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error);
    process.exit(1);
  }
};

startServer();