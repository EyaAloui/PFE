// controllers/compteurController.js
const Compteur = require('../models/compteur');
const User = require('../models/user');
const Voiture = require('../models/voiture');

const getAllCompteurs = async (req, res) => {
  try {
    const compteurs = await Compteur.findAll({
      include: [
        { model: User, attributes: ['nom', 'prenom'] },
        { model: Voiture, attributes: ['matricule', 'type', 'num_chapeau'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(compteurs);
  } catch (err) {
    console.error("Erreur getAllCompteurs:", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
};

module.exports = { getAllCompteurs };
