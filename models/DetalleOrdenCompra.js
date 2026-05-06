const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleOrdenCompra = sequelize.define('DetalleOrdenCompra', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  NroOrdenC: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'orden_compra',
      key: 'NroOrdenC'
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
  descripcion: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: { args: [1], msg: 'La cantidad debe ser al menos 1' }
    }
  },
  precio: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00
  },
  montouni: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00
  }
}, {
  tableName: 'detalle_orden_compra'
});

module.exports = DetalleOrdenCompra;
