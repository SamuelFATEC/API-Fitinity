
const router = require('express').Router();
const follows = require('../controllers/follow.controller');
const { autenticar } = require('../middlewares/auth.middleware');

/**
 * @swagger
 * /users/me/following/{id}:
 *   post:
 *     summary: Seguir um usuário
 *     tags: [Relacionamentos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário que deseja seguir
 *     responses:
 *       201:
 *         description: Relacionamento criado com sucesso
 *       200:
 *         description: O relacionamento já existia
 *       400:
 *         description: Não é permitido seguir o próprio perfil
 *       401:
 *         description: Não autorizado
 *       404:
 *         description: Perfil não encontrado
 */
router.post('/me/following/:id', autenticar, follows.follow);

/**
 * @swagger
 * /users/me/following/{id}:
 *   delete:
 *     summary: Deixar de seguir um usuário
 *     tags: [Relacionamentos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário
 *     responses:
 *       204:
 *         description: Relacionamento removido
 *       401:
 *         description: Não autorizado
 */
router.delete('/me/following/:id', autenticar, follows.unfollow);

/**
 * @swagger
 * /users/me/following:
 *   get:
 *     summary: Listar usuários seguidos pelo usuário autenticado
 *     tags: [Relacionamentos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuários seguidos
 *       401:
 *         description: Não autorizado
 *       404:
 *         description: Perfil não encontrado
 */
router.get('/me/following', autenticar, follows.following);

/**
 * @swagger
 * /users/me/followers:
 *   get:
 *     summary: Listar seguidores do usuário autenticado
 *     tags: [Relacionamentos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de seguidores
 *       401:
 *         description: Não autorizado
 *       404:
 *         description: Perfil não encontrado
 */
router.get('/me/followers', autenticar, follows.followers);

/**
 * @swagger
 * /users/{id}/mutuals:
 *   get:
 *     summary: Listar usuários seguidos em comum
 *     tags: [Relacionamentos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do outro usuário
 *     responses:
 *       200:
 *         description: Lista de usuários seguidos em comum
 *       401:
 *         description: Não autorizado
 *       404:
 *         description: Um dos perfis não foi encontrado
 */
router.get('/:id/mutuals', autenticar, follows.mutuals);

module.exports = router;