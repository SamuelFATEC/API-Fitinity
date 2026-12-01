const router = require('express').Router({ mergeParams: true });
const comments = require('../controllers/comment.controller');

router.post('/', comments.create);
router.get('/', comments.list);
router.patch('/:commentId', comments.update);
router.delete('/:commentId', comments.remove);

module.exports = router;
