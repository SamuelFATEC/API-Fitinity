const router = require('express').Router();
const posts = require('../controllers/post.controller');
const comments = require('./comment.routes');
const { autenticar } = require('../middlewares/auth.middleware');

const { receive } = require('../middlewares/post-image.middleware');

router.use(autenticar);
router.get('/images/:name', posts.getImage);
router.post('/', receive, posts.create);
router.get('/', posts.list);
router.get('/:id', posts.get);
router.patch('/:id', receive, posts.update);
router.delete('/:id', posts.remove);
router.post('/:id/likes', posts.like);
router.delete('/:id/likes', posts.unlike);
router.use('/:id/comments', comments);

module.exports = router;
