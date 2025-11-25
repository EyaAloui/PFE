const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cme = sequelize.define('Cme', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nom: { type: DataTypes.STRING, allowNull: false },
  prenom: { type: DataTypes.STRING, allowNull: false },
  username: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
   photo: { type: DataTypes.STRING, allowNull: true } 
}, {
  timestamps: true
});

module.exports = Cme;
