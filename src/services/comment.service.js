const { Comment, User } = require('../models');
const { visiblePost } = require('./post.service');
const { fail, id, content } = require('../routes/community.validation');

async function create(postId, userId, body) {
    const post = await visiblePost(postId, userId);
    const comment = await Comment.create({
        post_id: post.id,
        user_id: userId,
        content: content(body?.content)
    });
    return comment;
}

async function list(postId, userId) {
    const post = await visiblePost(postId, userId);
    const comments = await Comment.findAll({
        where: { post_id: post.id },
        include: [{ model: User, as: 'author', attributes: ['id', 'name', 'avatar_url'] }],
        order: [['created_at', 'ASC'], ['id', 'ASC']]
    });
    return comments;
}

async function ownComment(postId, userId, commentId) {
    const post = await visiblePost(postId, userId);
    const comment = await Comment.findOne({
        where: { id: id(commentId), post_id: post.id }
    });

    if (!comment) fail(404, 'Comentário não encontrado.');
    if (Number(comment.user_id) !== Number(userId)) {
        fail(403, 'O comentário pertence a outro usuário.');
    }
    return comment;
}

async function update(postId, userId, commentId, body) {
    const comment = await ownComment(postId, userId, commentId);
    await comment.update({ content: content(body?.content) });
    return comment;
}

async function remove(postId, userId, commentId) {
    const comment = await ownComment(postId, userId, commentId);
    await comment.destroy();
}

module.exports = { create, list, update, remove };
