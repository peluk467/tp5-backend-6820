const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');
const Empleado = require('./empleado.model');

const Publicacion = sequelize.define('Publicacion', {
  titulo: { type: DataTypes.STRING, allowNull: false },
  contenido: { type: DataTypes.TEXT, allowNull: false },
  imagenAsociada: { type: DataTypes.TEXT }, // base64 o URL
  fechaPublicacion: { type: DataTypes.STRING },
  vigente: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
  tableName: 'publicaciones',
  timestamps: true
});

Publicacion.belongsTo(Empleado, { as: 'empleado', foreignKey: 'empleadoId' });
Empleado.hasMany(Publicacion, { foreignKey: 'empleadoId' });

module.exports = Publicacion;
