const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { autenticar } = require('../middlewares/auth.middleware');

// Rotas públicas (não exigem token prévio)
router.post('/register', (req, res, next) => authController.registrar(req, res, next));
router.post('/login', (req, res, next) => authController.login(req, res, next));

module.exports = router;