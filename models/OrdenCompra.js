const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrdenCompra = sequelize.define('OrdenCompra', {
  NroOrdenC: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fechaEmision: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  Situacion: {
    type: DataTypes.STRING(50),
    allowNull: false,
    defaultValue: 'PENDIENTE'
  },
  Total: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00
  },
  CodLab: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'laboratorios',
      key: 'CodLab'
    }
  },
  NrofacturaProv: {
    type: DataTypes.STRING(50),
    allowNull: true
  }
}, {
  tableName: 'orden_compra'
});

module.exports = OrdenCompra;
