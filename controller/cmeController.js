const bcrypt = require('bcrypt');
const Cme = require('../models/cme'); // ton modèle société
const jwt = require('jsonwebtoken');
// Créer un utilisateur société

const multer = require('multer');
const path = require('path');

// Où stocker les fichiers
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, 'uploads/'); // dossier 'uploads' à la racine
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); // ex: 1234567890.jpg
  }
});

const upload = multer({ storage: storage });
const cmeregister = async (req, res) => {
  try {
    const { nom, prenom, username, password } = req.body;
    if (!username || !nom || !prenom || !password) {
      return res.status(400).json({ message: "Tous les champs sont requis." });
    }

    // Vérifier si le username existe
    const existingUser = await Cme.findOne({ where: { username } });
    if (existingUser) return res.status(400).json({ message: "Username déjà utilisé." });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer utilisateur
    const newCme = await Cme.create({
      nom,
      prenom,
      username,
      password: hashedPassword,
      photo: req.file ? req.file.filename : null
    });

    res.status(201).json({
      message: 'Compte société créé avec succès',
      user: {
        id: newCme.id,
        nom: newCme.nom,
        prenom: newCme.prenom,
        username: newCme.username,
        photo: newCme.photo
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};


// Connexion société
const cmeLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await Cme.findOne({ where: { username } });
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable ❌' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Mot de passe incorrect ❌' });

    // Générer un token JWT
    const token = jwt.sign(
      { id: user.id, nom: user.nom, username: user.username },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1h" }
    );

    // Construire l’URL complète de l’image si elle existe
    let userData = user.toJSON(); // convertit l’instance Sequelize en objet JS simple

   if (userData.photo) {
  userData.photo = `http://localhost:3000/uploads/${userData.photo}`;
}

    res.status(200).json({
      message: 'Connexion réussie ✅',
      token,
      user: userData
    });

  } catch (error) {
    console.error('Erreur login:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};


const me = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Non autorisé" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");

    const user = await Cme.findByPk(decoded.id);
    res.json({ nom: user.nom, prenom: user.prenom, username: user.username });
  } catch (err) {
    res.status(401).json({ message: "Token invalide" });
  }
};

const getAllCmes = async (req, res) => {
  try {
    const cmes = await Cme.findAll();

    const data = cmes.map(cme => ({
      id: cme.id,
      nom: cme.nom,
      prenom: cme.prenom,
      username: cme.username,
      photo: cme.photo
        ? `http://localhost:3000/uploads/${cme.photo}`
        : null
    }));

    res.status(200).json({ cmes: data });
  } catch (error) {
    console.error("Erreur lors de la récupération des CME:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};


// 🧩 Mise à jour d’un Admin avec image
const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Multer gère multipart/form-data → req.body est accessible ici
    const { nom, prenom, username, password } = req.body || {};
    console.log("🟢 Body reçu :", req.body);

    const admin = await Cme.findByPk(id);
    if (!admin) return res.status(404).json({ message: "Admin non trouvé" });

    // ✅ Si une image est uploadée, on la prend
    const newPhoto = req.file ? req.file.filename : admin.photo;

    // ✅ Si un nouveau mot de passe est fourni → on le hash
    let hashedPassword = admin.password;
    if (password && password.trim() !== "") {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const updatedData = {
      nom: nom || admin.nom,
      prenom: prenom || admin.prenom,
      username: username || admin.username,
      password: hashedPassword,
      photo: newPhoto,
    };

    console.log("🟡 Mise à jour avec :", updatedData);

    await admin.update(updatedData);
    await admin.reload();

    res.json({
      message: "✅ Admin mis à jour avec succès",
      admin,
    });
  } catch (error) {
    console.error("Erreur mise à jour admin :", error);
    res.status(500).json({
      message: "Erreur lors de la mise à jour",
      error: error.message,
    });
  }
};
// 🧩 Supprimer un admin (CME)
const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifier si l’admin existe
    const admin = await Cme.findByPk(id);
    if (!admin) {
      return res.status(404).json({ message: "Admin non trouvé" });
    }

    // Supprimer du système
    await admin.destroy();

    res.json({ message: "Admin supprimé avec succès" });
  } catch (error) {
    console.error("Erreur suppression admin :", error);
    res.status(500).json({ message: "Erreur lors de la suppression", error: error.message });
  }
};

module.exports = { cmeregister, cmeLogin, me,updateAdmin, upload,getAllCmes, deleteAdmin  };
