const express = require('express');
const router = express.Router();
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const postRoutes = require('./post.routes');
const followRoutes = require('./follow.routes');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/users', followRoutes);
router.use('/posts', postRoutes);
module.exports = router;
