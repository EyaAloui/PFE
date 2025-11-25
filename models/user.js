const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  prenom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  date_naissance: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  cin: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  numero_permis: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  photo: { 
    type: DataTypes.STRING,
    allowNull: true
  },
  telephone: {
    type: DataTypes.STRING,
    allowNull: false
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  timestamps: true
});

// Hook pour générer l’ID automatique au format CLO001, CLO002, ...
User.beforeCreate(async (user, options) => {
  const lastUser = await User.findOne({
    order: [['createdAt', 'DESC']]
  });

  let nextNumber = 1; // par défaut pour le premier utilisateur

  if (lastUser && lastUser.id) {
    // extraire la partie numérique après "CLO"
    const match = lastUser.id.match(/\d+$/);
    if (match) {
      const lastNum = parseInt(match[0], 10);
      nextNumber = lastNum + 1;
    }
  }

  // Construire l'ID au format CLO001, CLO002, ...
  user.id = `CLO${String(nextNumber).padStart(4, '0')}`;
});



module.exports = User;
