const comments = require('../services/comment.service');

async function create(req, res) {
    const comment = await comments.create(req.params.id, req.user.id, req.body);
    res.status(201).json(comment);
}

async function list(req, res) {
    res.json(await comments.list(req.params.id, req.user.id));
}

async function update(req, res) {
    const comment = await comments.update(req.params.id, req.user.id, req.params.commentId, req.body);
    res.json(comment);
}

async function remove(req, res) {
    await comments.remove(req.params.id, req.user.id, req.params.commentId);
    res.sendStatus(204);
}

module.exports = { create, list, update, remove };
