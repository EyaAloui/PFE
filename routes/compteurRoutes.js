const express = require('express');
const router = express.Router();
const { getAllCompteurs } = require('../controller/compteurController');

// GET /api/compteurs
router.get('/compteurs', getAllCompteurs);

module.exports = router;
