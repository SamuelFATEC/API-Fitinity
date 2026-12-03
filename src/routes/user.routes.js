const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { autenticar } = require('../middlewares/auth.middleware');
const uploadAvatar = require('../middlewares/upload.middleware');

// Rota protegida: deve utilizar o middleware 'autenticar' para verificar o token

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Consultar perfil do usuário autenticado
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dados do perfil retornados com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensagem:
 *                   type: string
 *                   example: Sessão atual validada via Token JWT
 *                 User:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     name:
 *                       type: string
 *                       example: Maria Silva
 *                     email:
 *                       type: string
 *                       example: maria@email.com
 *                     avatar_url:
 *                       type: string
 *                       nullable: true
 *                     phone:
 *                       type: string
 *                       nullable: true
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Usuário não encontrado
 */
router.get('/me', autenticar, (req, res) => userController.me(req, res));

/**
 * @swagger
 * /users/me:
 *   patch:
 *     summary: Atualizar dados do perfil
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Maria Silva
 *               email:
 *                 type: string
 *                 format: email
 *                 example: maria@email.com
 *               avatar_url:
 *                 type: string
 *                 nullable: true
 *               phone:
 *                 type: string
 *                 example: "11999999999"
 *               instagram_url:
 *                 type: string
 *                 nullable: true
 *               linkedin_url:
 *                 type: string
 *                 nullable: true
 *               show_email:
 *                 type: boolean
 *               show_phone:
 *                 type: boolean
 *               show_instagram:
 *                 type: boolean
 *               show_linkedin:
 *                 type: boolean
 *               show_posts:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso
 *       400:
 *         description: E-mail já pertence a outro usuário
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Usuário não encontrado
 */
router.patch('/me', autenticar, (req, res, next) => userController.atualizar(req, res, next));

/**
 * @swagger
 * /users/me:
 *   delete:
 *     summary: Excluir a conta do usuário autenticado
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Usuário excluído com sucesso
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Usuário não encontrado
 */
router.delete('/me', autenticar, (req, res, next) => userController.excluir(req, res, next));

/**
 * @swagger
 * /users/me/avatar:
 *   post:
 *     summary: Enviar ou atualizar a foto de perfil
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - avatar
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *                 description: Arquivo de imagem do perfil
 *     responses:
 *       200:
 *         description: Foto de perfil enviada com sucesso
 *       400:
 *         description: Arquivo de imagem não enviado ou inválido
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Usuário não encontrado
 *       413:
 *         description: Arquivo enviado ultrapassou o limite máximo de 2 MB
 */
router.post('/me/avatar', autenticar, uploadAvatar.single('avatar'),(req, res, next) => userController.uploadAvatar(req, res, next));

/**
 * @swagger
 * /users/me/avatar:
 *   delete:
 *     summary: Remover a foto de perfil
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Foto de perfil removida com sucesso
 *       400:
 *         description: Usuário não possui foto de perfil para remover
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Usuário não encontrado
 */
router.delete('/me/avatar', autenticar, (req, res, next) => userController.removerAvatar(req, res, next));

module.exports = router;