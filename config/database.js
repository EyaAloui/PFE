// config/db.config.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('compteur', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;
