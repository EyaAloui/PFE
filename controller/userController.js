const path = require('path');
const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const multer = require('multer');
const { Op } = require('sequelize');
// Stockage fichiers
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });
const register = async (req, res) => {
  try {
    const {
      nom,
      prenom,
      date_naissance,
      cin,
      numero_permis,
      telephone,
      username,
      password
    } = req.body; // maintenant req.body est défini grâce à multer

    if (!nom || !prenom || !date_naissance || !cin || !numero_permis || !telephone || !username || !password) {
      return res.status(400).json({ message: "Veuillez remplir tous les champs obligatoires." });
    }

    // Vérification unicité
    const existingUser = await User.findOne({
      where: {
        [Op.or]: [
          { username },
          { cin },
          { numero_permis }
        ]
      }
    });

    if (existingUser) {
      let message = "";
      if (existingUser.username === username) message += "Nom d'utilisateur déjà utilisé. ";
      if (existingUser.cin === cin) message += "CIN déjà utilisé. ";
      if (existingUser.numero_permis === numero_permis) message += "Numéro de permis déjà utilisé.";
      return res.status(400).json({ message });
    }

    // Photo si fournie
    const photo = req.file ? req.file.filename : null;

    // Hashage mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création user
    const newUser = await User.create({
      nom,
      prenom,
      date_naissance,
      cin,
      numero_permis,
      telephone,
      username,
      password: hashedPassword,
      photo
    });

    return res.status(201).json({
      message: "Utilisateur créé avec succès ✔",
      user: newUser
    });

  } catch (error) {
    console.error("Erreur register:", error);
    return res.status(500).json({
      message: "Erreur serveur",
      error: error.message
    });
  }
};


// const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.findAll();

//     // On ajoute l'URL complète de la photo
//     const usersWithPhotoUrl = users.map(user => ({
//       ...user.toJSON(),
//       photoUrl: user.photo 
//         ? `${req.protocol}://${req.get('host')}/${user.photo.replace(/\\/g, '/')}`
//         : null
//     }));

//     res.json(usersWithPhotoUrl);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Erreur serveur' });
//   }
// };
const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();

    const data = users.map(user => ({
      id: user.id,
      nom: user.nom,
      prenom: user.prenom,
      username: user.username,
      cin: user.cin,
      numero_permis: user.numero_permis,
      telephone: user.telephone,
      date_naissance: user.date_naissance,
      photo: user.photo
        ? `http://localhost:3000/uploads/${user.photo}`
        : null
    }));

    res.status(200).json({ users: data }); // j'ai renommé en "users" pour plus de clarté
  } catch (error) {
    console.error("Erreur lors de la récupération des utilisateurs:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};


// 🔵 Mettre à jour un utilisateur
const updateUser = async (req, res) => {
  try {
    // Vérifier si l'utilisateur existe
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    // Champs à mettre à jour
    const { nom, prenom, date_naissance, cin, numero_permis, telephone, username, email, role, password } = req.body;

    // Mise à jour des valeurs
    if (nom) user.nom = nom;
    if (prenom) user.prenom = prenom;
    if (date_naissance) user.date_naissance = date_naissance;
    if (cin) user.cin = cin;
    if (numero_permis) user.numero_permis = numero_permis;
    if (telephone) user.telephone = telephone;
    if (username) user.username = username;
    if (email) user.email = email;
    if (role) user.role = role;
    if (password) user.password = password; // Pense à hasher si tu veux

    await user.save();

    res.json({ message: "Utilisateur mis à jour avec succès", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
// 🔴 Supprimer un utilisateur
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    await user.destroy();

    res.json({ message: 'Utilisateur supprimé avec succès' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};
const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};


// GET /api/user/search?id=1 ou /api/user/search?cin=12345678
const searchUser = async (req, res) => {
  try {
    const { id, cin } = req.query;

    if (!id && !cin) {
      return res.status(400).json({ error: "❌ Fournir un id ou un cin" });
    }

    const user = await User.findOne({
      where: id ? { id } : { cin }
    });

    if (!user) {
      return res.status(404).json({ error: "❌ Propriétaire introuvable" });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur lors de la recherche" });
  }
};



module.exports = { register,upload, getAllUsers, updateUser, deleteUser,getUserById,searchUser };
