const router = require('express').Router();
const posts = require('../controllers/post.controller');
const comments = require('./comment.routes');
const { autenticar } = require('../middlewares/auth.middleware');

const { receive } = require('../middlewares/post-image.middleware');

router.use(autenticar);

/**
 * @swagger
 * /posts/images/{name}:
 *   get:
 *     summary: Consultar imagem de uma publicação
 *     tags: [Publicações]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *         description: Nome do arquivo de imagem
 *     responses:
 *       200:
 *         description: Arquivo de imagem retornado
 *         content:
 *           image/*:
 *             schema:
 *               type: string
 *               format: binary
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Imagem não encontrada ou não visível
 */
router.get('/images/:name', posts.getImage);

/**
 * @swagger
 * /posts:
 *   post:
 *     summary: Criar uma publicação
 *     tags: [Publicações]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *                 example: Minha primeira publicação na comunidade!
 *               title:
 *                 type: string
 *                 nullable: true
 *                 example: Meu treino
 *               topic:
 *                 type: string
 *                 nullable: true
 *                 example: Ginástica artística
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Imagem JPEG, PNG ou WebP de até 5 MB
 *     responses:
 *       201:
 *         description: Publicação criada com sucesso
 *       400:
 *         description: Dados inválidos ou conteúdo não informado
 *       401:
 *         description: Usuário não autenticado
 *       413:
 *         description: Imagem enviada ultrapassa o limite máximo de 5 MB
 */
router.post('/', receive, posts.create);

/**
 * @swagger
 * /posts:
 *   get:
 *     summary: Listar publicações disponíveis
 *     tags: [Publicações]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de publicações retornada com sucesso
 *       401:
 *         description: Usuário não autenticado
 */
router.get('/', posts.list);

/**
 * @swagger
 * /posts/{id}:
 *   get:
 *     summary: Consultar uma publicação específica
 *     tags: [Publicações]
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
 *         description: Publicação encontrada
 *       400:
 *         description: Identificador inválido
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Publicação não encontrada ou não visível
 */
router.get('/:id', posts.get);


/**
 * @swagger
 * /posts/{id}:
 *   patch:
 *     summary: Atualizar uma publicação própria
 *     tags: [Publicações]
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
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               content:
 *                 type: string
 *                 example: Conteúdo atualizado da publicação
 *               title:
 *                 type: string
 *                 nullable: true
 *               topic:
 *                 type: string
 *                 nullable: true
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Nova imagem JPEG, PNG ou WebP de até 5 MB
 *     responses:
 *       200:
 *         description: Publicação atualizada com sucesso
 *       400:
 *         description: Identificador ou dados inválidos
 *       401:
 *         description: Usuário não autenticado
 *       413:
 *         description: Imagem enviada ultrapassa o limite máximo de 5 MB
 *       403:
 *         description: A publicação pertence a outro usuário
 *       404:
 *         description: Publicação não encontrada
 */
router.patch('/:id', receive, posts.update);

/**
 * @swagger
 * /posts/{id}:
 *   delete:
 *     summary: Excluir uma publicação própria
 *     tags: [Publicações]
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
 *       204:
 *         description: Publicação excluída com sucesso
 *       400:
 *         description: Identificador inválido
 *       401:
 *         description: Usuário não autenticado
 *       403:
 *         description: A publicação pertence a outro usuário
 *       404:
 *         description: Publicação não encontrada
 */
router.delete('/:id', posts.remove);

/**
 * @swagger
 * /posts/{id}/likes:
 *   post:
 *     summary: Curtir uma publicação
 *     tags: [Curtidas]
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
 *       201:
 *         description: Curtida registrada com sucesso
 *       200:
 *         description: Curtida já existente
 *       400:
 *         description: Identificador inválido
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Publicação não encontrada ou não visível
 */
router.post('/:id/likes', posts.like);

/**
 * @swagger
 * /posts/{id}/likes:
 *   delete:
 *     summary: Remover curtida de uma publicação
 *     tags: [Curtidas]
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
 *       204:
 *         description: Curtida removida com sucesso
 *       400:
 *         description: Identificador inválido
 *       401:
 *         description: Usuário não autenticado
 *       404:
 *         description: Publicação não encontrada ou não visível
 */
router.delete('/:id/likes', posts.unlike);
router.use('/:id/comments', comments);

module.exports = router;
