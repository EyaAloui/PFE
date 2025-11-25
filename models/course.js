const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Courses = sequelize.define('Courses', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  duree: { type: DataTypes.FLOAT },
  date: { type: DataTypes.DATE },
  distance: { type: DataTypes.FLOAT },
  prix: { type: DataTypes.FLOAT }
}, {
  timestamps: true
});

module.exports = Courses;
