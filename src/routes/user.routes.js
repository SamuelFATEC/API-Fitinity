const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { autenticar } = require('../middlewares/auth.middleware');
const uploadAvatar = require('../middlewares/upload.middleware');

// Rota protegida: deve utilizar o middleware 'autenticar' para verificar o token
router.get('/me', autenticar, (req, res) => userController.me(req, res));
router.patch('/me', autenticar, (req, res, next) => userController.atualizar(req, res, next));
router.delete('/me', autenticar, (req, res, next) => userController.excluir(req, res, next));
router.post('/me/avatar', autenticar, uploadAvatar.single('avatar'),(req, res, next) => userController.uploadAvatar(req, res, next));
router.delete('/me/avatar', autenticar, (req, res, next) => userController.removerAvatar(req, res, next));

module.exports = router;