
// RUTAS DE AUTENTICAION 
// Endpoints publicos registro y login
// Endpoints protegidos perfil y Usuario

const express = require('express');
const router = express.Router();

const {register , login, getProfile} = require('../controller/authController');
const  authMiddleware  = require('../middlewares/authMiddleware');

// Swagger

router.post('/register', register);

// Swagger

router.post('/login', login);

// Swagger

router.get('/me', authMiddleware, getProfile);

module.exports = router;
