const express = require('express');
const router = express.Router(); // Initialisation de router
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');



const multer = require('multer');
const saltRounds = 10;

// Middleware d'authentification JWT
const authenticateJWT = (req, res, next) => {
  const authHeader = req.header('Authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(403).json({ message: 'Accès interdit' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, 'votre_secret');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalide' });
  }
};

// Configuration de multer pour les fichiers en mémoire
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });
const login = async (req, res) => {
  const { login, password } = req.body;

  if (!login || !password) {
    return res.status(400).json({ message: 'Champs login et password requis' });
  }

  let user;
  if (login.includes('@')) {
    user = await User.findOne({ where: { email: login } });
  } else {
    user = await User.findOne({ where: { username: login } });
  }

  if (!user) {
    return res.status(400).json({ message: 'Utilisateur non trouvé' });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(400).json({ message: 'Mot de passe incorrect' });
  }

  const token = jwt.sign({ id: user.idUser }, 'votre_secret', { expiresIn: '1h' });

  res.status(200).json({
    message: 'Connexion réussie',
    user: { id: user.idUser, username: user.username, email: user.email },
    token
  });
};


module.exports = {
  login,

  authenticateJWT,

};