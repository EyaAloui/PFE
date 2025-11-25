const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Compteur = sequelize.define('Compteur', {
  numCompteur: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true
  },
  dateAchat: {
    type: DataTypes.DATEONLY, // ou DataTypes.DATE si tu veux aussi l'heure
    allowNull: false
  }
}, {
  timestamps: true
});

module.exports = Compteur;
