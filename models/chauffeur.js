const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Chauffeur = sequelize.define('Chauffeur', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nom: { type: DataTypes.STRING, allowNull: false },
  prenom: { type: DataTypes.STRING, allowNull: false },
  num_permis: { type: DataTypes.STRING },
  num_permis_place: { type: DataTypes.STRING },
  photo: { type: DataTypes.STRING },
  username: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false }
}, {
  timestamps: true
});

module.exports = Chauffeur;
