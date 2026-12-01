const router = require('express').Router();
const follows = require('../controllers/follow.controller');
const { autenticar } = require('../middlewares/auth.middleware');

router.post('/me/following/:id', autenticar, follows.follow);
router.delete('/me/following/:id', autenticar, follows.unfollow);
router.get('/me/following', autenticar, follows.following);
router.get('/me/followers', autenticar, follows.followers);
router.get('/:id/mutuals', autenticar, follows.mutuals);

module.exports = router;
