const db = require('./database');
const User = require('../models/user');
const Cme = require('../models/cme');
const Chauffeur = require('../models/chauffeur');
const Compteur = require('../models/compteur');
const Voiture = require('../models/voiture');
const Courses = require('../models/course');
const initDB = async () => {
  try {
    await db.authenticate();
    console.log('✅ Connexion à MySQL réussie');

    // Synchronisation (création des tables)
    await db.sync({ alter: true }); // ou force: true pour drop/recreate
    console.log('✅ Base de données synchronisée');
  } catch (error) {
    console.error('❌ Erreur de connexion à la base :', error);
  }
};

Cme.hasMany(User, { foreignKey: 'idCme' });
User.belongsTo(Cme, { foreignKey: 'idCme' });

/**
 * 🔹 Proprietaire 1..* Compteur
 */
User.hasMany(Compteur, { foreignKey: 'idProprietaire' });
Compteur.belongsTo(User, { foreignKey: 'idProprietaire' });

/**
 * 🔹 Compteur 1..1 Voiture
 */
Compteur.hasOne(Voiture, { foreignKey: 'idCompteur' });
Voiture.belongsTo(Compteur, { foreignKey: 'idCompteur' });

/**
 * 🔹 Compteur 1..* Courses
 */
Compteur.hasMany(Courses, { foreignKey: 'idCompteur' });
Courses.belongsTo(Compteur, { foreignKey: 'idCompteur' });

/**
 * 🔹 Proprietaire 1..* Chauffeur
 */
User.hasMany(Chauffeur, { foreignKey: 'idProprietaire' });
Chauffeur.belongsTo(User, { foreignKey: 'idProprietaire' });

module.exports = {
  initDB,
  User,
  Cme,Chauffeur,Compteur,Voiture,Courses
};