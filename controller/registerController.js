const bcrypt = require('bcrypt');
const User = require('../models/user');
const { Op } = require('sequelize');
const Compteur = require('../models/compteur');
const Voiture = require('../models/voiture');

const compteur = async (req, res) => {
  const t = await User.sequelize.transaction();

  try {
    const {
      idUser,        // si propriétaire déjà existant
      cinUser,       // autre option pour rechercher un propriétaire
      nom,
      prenom,
      date_naissance,
      cin,
      numero_permis,
      photo,
      telephone,
      username,
      password,
      voiture,       // { type, matricule, num_chapeau, validite_laisser_passer, photo }
      dateAchat      // ✅ nouvelle valeur pour le compteur
    } = req.body;

    let user;

    // 1️⃣ Vérifier si un propriétaire existe déjà
    if (idUser || cinUser) {
      user = await User.findOne({
        where: idUser ? { id: idUser } : { cin: cinUser }
      });

      if (!user) {
        return res.status(404).json({ error: "❌ Propriétaire introuvable" });
      }
    } else {
      // 2️⃣ Créer un nouveau propriétaire
      const hashedPassword = await bcrypt.hash(password, 10);

      user = await User.create({
        nom,
        prenom,
        date_naissance,
        cin,
        numero_permis,
        photo,
        telephone,
        username,
        password: hashedPassword
      }, { transaction: t });
    }

    // 3️⃣ Créer le compteur lié au propriétaire
    const compteur = await Compteur.create({
      idProprietaire: user.id,
      dateAchat: dateAchat || new Date()
    }, { transaction: t });

    // 4️⃣ Créer la voiture liée au compteur
    const voitureCreated = await Voiture.create({
      type: voiture.type,
      matricule: voiture.matricule,
      num_chapeau: voiture.num_chapeau,
      validite_laisser_passer: voiture.validite_laisser_passer,
      photo: voiture.photo,
      idCompteur: compteur.id
    }, { transaction: t });

    await t.commit();

    res.status(201).json({
      message: "✅ Propriétaire + Compteur + Voiture enregistrés avec succès",
      user,
      compteur,
      voiture: voitureCreated
    });

  } catch (error) {
    await t.rollback();
    console.error(error);
    res.status(500).json({ error: "Erreur lors de l'inscription" });
  }
};


const register = async (req, res) => {
  try {
    const { nom, prenom, date_naissance, cin, numero_permis, photo, telephone, username, password } = req.body;

    // Vérifier si l'username ou CIN existe déjà
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ message: 'Nom d\'utilisateur déjà utilisé.' });
    }

    const existingCin = await User.findOne({ where: { cin } });
    if (existingCin) {
      return res.status(400).json({ message: 'CIN déjà utilisé.' });
    }

    const existingPermis = await User.findOne({ where: { numero_permis } });
    if (existingPermis) {
      return res.status(400).json({ message: 'Numéro de permis déjà utilisé.' });
    }

    // Hash du mot de passe avant sauvegarde
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création du user
    const newUser = await User.create({
      nom,
      prenom,
      date_naissance,
      cin,
      numero_permis,
      photo,
      telephone,
      username,
      password: hashedPassword
    });

    res.status(201).json({ message: 'Utilisateur créé avec succès', user: newUser });
  } catch (error) {
    console.error('Erreur register:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};



module.exports = {
  register, compteur,
};
