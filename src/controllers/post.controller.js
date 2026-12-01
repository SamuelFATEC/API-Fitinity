const posts = require('../services/post.service');
const { directory } = require('../middlewares/post-image.middleware');

async function create(req, res) {
    const post = await posts.create(req.user.id, req.body, req.file);
    res.status(201).json(post);
}

async function list(req, res) {
    res.json(await posts.list(req.user.id));
}

async function get(req, res) {
    res.json(await posts.get(req.params.id, req.user.id));
}

async function update(req, res) {
    const post = await posts.update(req.params.id, req.user.id, req.body, req.file);
    res.json(post);
}

async function remove(req, res) {
    await posts.remove(req.params.id, req.user.id);
    res.sendStatus(204);
}

async function getImage(req, res, next) {
    const name = await posts.getImage(req.params.name, req.user.id);
    res.set('Cache-Control', 'private, no-store');
    res.sendFile(name, { root: directory }, next);
}

async function like(req, res) {
    const { like, created } = await posts.like(req.params.id, req.user.id);
    res.status(created ? 201 : 200).json(like);
}

async function unlike(req, res) {
    await posts.unlike(req.params.id, req.user.id);
    res.sendStatus(204);
}

module.exports = { create, list, get, update, remove, like, unlike, getImage };
