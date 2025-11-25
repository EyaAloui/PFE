const express = require('express');
const router = express.Router();
const Cme = require('../models/cme'); 

const { cmeregister, cmeLogin, updateAdmin, upload , getAllCmes, deleteAdmin} = require('../controller/cmeController');

router.post('/registers',upload.single('photo'), cmeregister);

router.post('/cmeLogin', cmeLogin);

router.put("/updateAdmin/:id", upload.single("photo"), updateAdmin);

// route pour récupérer tous les CME
router.get('/all', getAllCmes);

router.delete("/deleteAdmin/:id",deleteAdmin)
// 🟢 Récupérer un CME par ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const cme = await Cme.findByPk(id);

    if (!cme) {
      return res.status(404).json({ message: 'CME non trouvé' });
    }

    res.json(cme);
  } catch (error) {
    console.error('Erreur lors de la récupération du CME :', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});


module.exports = router;