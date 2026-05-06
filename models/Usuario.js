const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El nombre es obligatorio' }
    }
  },
  email: {
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: {
      msg: 'El email ya está registrado'
    },
    validate: {
      isEmail: { msg: 'Debe ser un email válido' },
      notEmpty: { msg: 'El email es obligatorio' }
    }
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'La contraseña es obligatoria' },
      len: {
        args: [6, 255],
        msg: 'La contraseña debe tener al menos 6 caracteres'
      }
    }
  },
  rol: {
    type: DataTypes.ENUM('ADMIN', 'VENDEDOR', 'ALMACEN'),
    allowNull: false,
    defaultValue: 'VENDEDOR',
    validate: {
      isIn: {
        args: [['ADMIN', 'VENDEDOR', 'ALMACEN']],
        msg: 'Rol no válido. Debe ser ADMIN, VENDEDOR o ALMACEN'
      }
    }
  }
}, {
  tableName: 'usuarios'
});

module.exports = Usuario;
