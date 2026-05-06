const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Medicamento = sequelize.define('Medicamento', {
  CodMedicamento: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  descripcionMed: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'La descripción del medicamento es obligatoria' }
    }
  },
  fechaFabricacion: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  fechaVencimiento: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  Presentacion: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: { args: [0], msg: 'El stock no puede ser negativo' }
    }
  },
  precioVentaUni: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00,
    validate: {
      min: { args: [0], msg: 'El precio unitario no puede ser negativo' }
    }
  },
  precioVentaPres: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    defaultValue: 0.00
  },
  CodTipoMed: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'tipo_medic',
      key: 'CodTipoMed'
    }
  },
  Marca: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  CodEspec: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'especialidades',
      key: 'CodEspec'
    }
  }
}, {
  tableName: 'medicamentos'
});

module.exports = Medicamento;
