const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/userRoutes');
const cmeRoute = require('./routes/cmeRoute');
const compteurRoutes = require('./routes/compteurRoutes');
const path = require('path');
require('dotenv').config();


const db = require('./config/database'); // Initialise la connexion DB
const { initDB } = require('./config/config');

const app = express();

const port = process.env.PORT || 3000;
// 📦 Middlewares généraux
app.use(bodyParser.json());


app.use(cors());
app.use(express.json());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(express.json());

// Routes
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/user', userRoutes);
app.use('/cme', cmeRoute);

// Routes Compteurs
app.use("/api", compteurRoutes);
// 🗃️ Initialisation DB + Synchronisation modèles
initDB();

// Vérifier la connexion à la base de données
db.authenticate()
  .then(() => console.log('Connexion à la base de données réussie'))
  .catch(err => console.log('Erreur de connexion :', err));

// Synchroniser les modèles
db.sync()
  .then(() => console.log('Base de données synchronisée'))
  .catch(err => console.log('Erreur lors de la synchronisation :', err));

// 🚀 Lancement du serveur

app.use(express.static(path.join(__dirname, 'public')));
// Démarrer le serveur
// IMPORTANT: écouter sur toutes les interfaces (LAN)
const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`API on http://0.0.0.0:${PORT}`));

