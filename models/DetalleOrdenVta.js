const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleOrdenVta = sequelize.define('DetalleOrdenVta', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  NroOrdenVta: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'orden_venta',
      key: 'NroOrdenVta'
    }
  },
  CodMedicamento: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'medicamentos',
      key: 'CodMedicamento'
    }
  },
  descripcionMed: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  cantidadRequerida: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: { args: [1], msg: 'La cantidad debe ser al menos 1' }
    }
  }
}, {
  tableName: 'detalle_orden_vta'
});

module.exports = DetalleOrdenVta;
