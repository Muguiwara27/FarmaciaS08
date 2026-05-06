const sequelize = require('../config/database');

// Importar modelos
const Usuario = require('./Usuario');
const TipoMedic = require('./TipoMedic');
const Especialidad = require('./Especialidad');
const Laboratorio = require('./Laboratorio');
const Medicamento = require('./Medicamento');
const OrdenCompra = require('./OrdenCompra');
const DetalleOrdenCompra = require('./DetalleOrdenCompra');
const OrdenVenta = require('./OrdenVenta');
const DetalleOrdenVta = require('./DetalleOrdenVta');

// ==================== ASOCIACIONES ====================

// TipoMedic <-> Medicamento
TipoMedic.hasMany(Medicamento, { foreignKey: 'CodTipoMed', as: 'medicamentos' });
Medicamento.belongsTo(TipoMedic, { foreignKey: 'CodTipoMed', as: 'tipoMedicamento' });

// Especialidad <-> Medicamento
Especialidad.hasMany(Medicamento, { foreignKey: 'CodEspec', as: 'medicamentos' });
Medicamento.belongsTo(Especialidad, { foreignKey: 'CodEspec', as: 'especialidad' });

// Laboratorio <-> OrdenCompra
Laboratorio.hasMany(OrdenCompra, { foreignKey: 'CodLab', as: 'ordenesCompra' });
OrdenCompra.belongsTo(Laboratorio, { foreignKey: 'CodLab', as: 'laboratorio' });

// OrdenCompra <-> DetalleOrdenCompra
OrdenCompra.hasMany(DetalleOrdenCompra, { foreignKey: 'NroOrdenC', as: 'detalles' });
DetalleOrdenCompra.belongsTo(OrdenCompra, { foreignKey: 'NroOrdenC', as: 'ordenCompra' });

// Medicamento <-> DetalleOrdenCompra
Medicamento.hasMany(DetalleOrdenCompra, { foreignKey: 'CodMedicamento', as: 'detallesCompra' });
DetalleOrdenCompra.belongsTo(Medicamento, { foreignKey: 'CodMedicamento', as: 'medicamento' });

// OrdenVenta <-> DetalleOrdenVta
OrdenVenta.hasMany(DetalleOrdenVta, { foreignKey: 'NroOrdenVta', as: 'detalles' });
DetalleOrdenVta.belongsTo(OrdenVenta, { foreignKey: 'NroOrdenVta', as: 'ordenVenta' });

// Medicamento <-> DetalleOrdenVta
Medicamento.hasMany(DetalleOrdenVta, { foreignKey: 'CodMedicamento', as: 'detallesVenta' });
DetalleOrdenVta.belongsTo(Medicamento, { foreignKey: 'CodMedicamento', as: 'medicamento' });

module.exports = {
  sequelize,
  Usuario,
  TipoMedic,
  Especialidad,
  Laboratorio,
  Medicamento,
  OrdenCompra,
  DetalleOrdenCompra,
  OrdenVenta,
  DetalleOrdenVta
};
