const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { autenticar } = require('../middlewares/auth.middleware');

// Rota protegida: deve utilizar o middleware 'autenticar' para verificar o token
router.get('/me', autenticar, (req, res) => userController.me(req, res));
router.patch('/me', autenticar, (req, res, next) => userController.atualizar(req, res, next));

module.exports = router;