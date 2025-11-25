const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Voiture = sequelize.define('Voiture', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  type: { type: DataTypes.STRING },
  matricule: { type: DataTypes.STRING, allowNull: false, unique: true },
  num_chapeau: { type: DataTypes.STRING },
  validite_laisser_passer: { type: DataTypes.DATE },
  photo: { type: DataTypes.STRING }
}, {
  timestamps: true
});

module.exports = Voiture;
