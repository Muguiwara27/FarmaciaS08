const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const OrdenVenta = sequelize.define('OrdenVenta', {
  NroOrdenVta: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fechaEmision: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  Motivo: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  Situacion: {
    type: DataTypes.STRING(50),
    allowNull: false,
    defaultValue: 'PENDIENTE'
  }
}, {
  tableName: 'orden_venta'
});

module.exports = OrdenVenta;
