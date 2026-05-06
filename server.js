require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de bienvenida / health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🏥 API Farmacia - Sistema de Gestión Farmacéutica',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      medicamentos: '/api/medicamentos',
      laboratorios: '/api/laboratorios',
      compras: '/api/compras',
      ventas: '/api/ventas',
      tiposMedicamento: '/api/tipos-medicamento',
      especialidades: '/api/especialidades'
    }
  });
});

// Rutas
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/medicamentos', require('./routes/medicamento.routes'));
app.use('/api/laboratorios', require('./routes/laboratorio.routes'));
app.use('/api/compras', require('./routes/compra.routes'));
app.use('/api/ventas', require('./routes/venta.routes'));
app.use('/api/tipos-medicamento', require('./routes/tipoMedic.routes'));
app.use('/api/especialidades', require('./routes/especialidad.routes'));

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Ruta ${req.originalUrl} no encontrada.`
  });
});

// Manejo global de errores
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor.',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Iniciar servidor y sincronizar BD
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a MySQL establecida correctamente.');

    // Sincronizar modelos con la BD (alter: true para desarrollo)
    await sequelize.sync({ alter: true });
    console.log('✅ Modelos sincronizados con la base de datos.');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📋 Documentación: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al conectar con la base de datos:', error.message);
    process.exit(1);
  }
};

startServer();
