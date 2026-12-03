const router = require('express').Router({ mergeParams: true });
const comments = require('../controllers/comment.controller');


/**
 * @swagger
 * /posts/{id}/comments:
 *   post:
 *     summary: Criar um comentário em uma publicação
 *     tags: [Comentários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador da publicação
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: Ótima publicação!
 *     responses:
 *       201:
 *         description: Comentário criado com sucesso
 *       400:
 *         description: Dados inválidos ou conteúdo não informado
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Publicação não encontrada ou não visível
 */
router.post('/', comments.create);

/**
 * @swagger
 * /posts/{id}/comments:
 *   get:
 *     summary: Listar comentários de uma publicação
 *     tags: [Comentários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador da publicação
 *     responses:
 *       200:
 *         description: Lista de comentários retornada com sucesso
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Publicação não encontrada ou não visível
 */
router.get('/', comments.list);

/**
 * @swagger
 * /posts/{id}/comments/{commentId}:
 *   patch:
 *     summary: Atualizar um comentário próprio
 *     tags: [Comentários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador da publicação
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador do comentário
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: Comentário atualizado!
 *     responses:
 *       200:
 *         description: Comentário atualizado com sucesso
 *       400:
 *         description: Dados inválidos ou conteúdo não informado
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: O comentário pertence a outro usuário
 *       404:
 *         description: Publicação ou comentário não encontrado
 */
router.patch('/:commentId', comments.update);

/**
 * @swagger
 * /posts/{id}/comments/{commentId}:
 *   delete:
 *     summary: Excluir um comentário próprio
 *     tags: [Comentários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador da publicação
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador do comentário
 *     responses:
 *       204:
 *         description: Comentário excluído com sucesso
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: O comentário pertence a outro usuário
 *       404:
 *         description: Publicação ou comentário não encontrado
 */
router.delete('/:commentId', comments.remove);

module.exports = router;
