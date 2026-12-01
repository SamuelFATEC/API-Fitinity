const follows = require('../services/follow.service');

async function follow(req, res) {
    const { relationship, created } = await follows.follow(req.user.id, req.params.id);
    res.status(created ? 201 : 200).json(relationship);
}

async function unfollow(req, res) {
    await follows.unfollow(req.user.id, req.params.id);
    res.sendStatus(204);
}

async function following(req, res) {
    res.json(await follows.following(req.user.id));
}

async function followers(req, res) {
    res.json(await follows.followers(req.user.id));
}

async function mutuals(req, res) {
    res.json(await follows.mutuals(req.user.id, req.params.id));
}

module.exports = { follow, unfollow, following, followers, mutuals };
