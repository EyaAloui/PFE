const express = require('express');
const router = express.Router();

const {  compteur} = require('../controller/registerController');
const { login, authenticateJWT }  = require('../controller/loginController');
const { getAllUsers, updateUser, deleteUser, getUserById, register,upload} = require('../controller/userController');

router.post('/registerProp', upload.single('photo'), register);
router.post('/compteur', compteur);
router.post('/searchUser', register);
router.post('/login', login);
router.get('/users', getAllUsers);
// PUT update user
router.put('/update/:id', updateUser);

// DELETE user
router.delete('/delete/:id', deleteUser);

router.get('/users/:id', getUserById);
module.exports = router;