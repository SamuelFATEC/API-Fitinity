const { Comment, User } = require('../models');
const { visiblePost } = require('./post.controller');
const { fail, id, content } = require('../routes/community.validation');

async function create(req, res) {
    const post = await visiblePost(req);
    const comment = await Comment.create({
        post_id: post.id,
        user_id: req.user.id,
        content: content(req.body?.content)
    });
    res.status(201).json(comment);
}

async function list(req, res) {
    const post = await visiblePost(req);
    const comments = await Comment.findAll({
        where: { post_id: post.id },
        include: [{ model: User, as: 'author', attributes: ['id', 'name', 'avatar_url'] }],
        order: [['created_at', 'ASC'], ['id', 'ASC']]
    });
    res.json(comments);
}

async function ownComment(req) {
    const post = await visiblePost(req);
    const comment = await Comment.findOne({
        where: { id: id(req.params.commentId), post_id: post.id }
    });
    if (!comment) fail(404, 'Comentário não encontrado.');
    if (comment.user_id !== req.user.id) fail(403, 'O comentário pertence a outro usuário.');
    return comment;
}

async function update(req, res) {
    const comment = await ownComment(req);
    await comment.update({ content: content(req.body?.content) });
    res.json(comment);
}

async function remove(req, res) {
    const comment = await ownComment(req);
    await comment.destroy();
    res.sendStatus(204);
}

module.exports = { create, list, update, remove };
