const { User, Follow } = require('../models');
const { fail, id } = require('../routes/community.validation');

const attributes = ['id', 'name', 'avatar_url'];
const options = { attributes, joinTableAttributes: [], order: [['name', 'ASC'], ['id', 'ASC']] };

async function userById(userId) {
    const user = await User.findByPk(userId, { attributes });
    if (!user) fail(404, 'Perfil não encontrado.');
    return user;
}

async function follow(req, res) {
    const target = id(req.params.id);
    if (target === req.user.id) fail(400, 'Você não pode seguir seu próprio perfil.');
    await userById(target);
    const [relationship, created] = await Follow.findOrCreate({
        where: { follower_id: req.user.id, followed_id: target }
    });
    res.status(created ? 201 : 200).json(relationship);
}

async function unfollow(req, res) {
    await Follow.destroy({
        where: { follower_id: req.user.id, followed_id: id(req.params.id) }
    });
    res.sendStatus(204);
}

async function following(req, res) {
    const user = await userById(req.user.id);
    res.json(await user.getFollowing(options));
}

async function followers(req, res) {
    const user = await userById(req.user.id);
    res.json(await user.getFollowers(options));
}

async function mutuals(req, res) {
    const [user, target] = await Promise.all([
        userById(req.user.id),
        userById(id(req.params.id))
    ]);
    const [ownFollowing, targetFollowing] = await Promise.all([
        user.getFollowing(options),
        target.getFollowing({ ...options, attributes: ['id'] })
    ]);
    const targetIds = new Set(targetFollowing.map(profile => profile.id));
    res.json(ownFollowing.filter(profile => targetIds.has(profile.id)));
}

module.exports = { follow, unfollow, following, followers, mutuals };
