const { User, Follow } = require('../models');
const { fail, id } = require('../routes/community.validation');

const attributes = ['id', 'name', 'avatar_url'];
const options = { attributes, joinTableAttributes: [], order: [['name', 'ASC'], ['id', 'ASC']] };

async function userById(userId) {
    const user = await User.findByPk(userId, { attributes });
    if (!user) fail(404, 'Perfil não encontrado.');
    return user;
}

async function follow(userId, targetId) {
    const target = id(targetId);
    if (target === userId) fail(400, 'Você não pode seguir seu próprio perfil.');
    await userById(target);
    const [relationship, created] = await Follow.findOrCreate({
        where: { follower_id: userId, followed_id: target }
    });
    return { relationship, created };
}

async function unfollow(userId, targetId) {
    await Follow.destroy({
        where: { follower_id: userId, followed_id: id(targetId) }
    });
}

async function following(userId) {
    const user = await userById(userId);
    return await user.getFollowing(options);
}

async function followers(userId) {
    const user = await userById(userId);
    return await user.getFollowers(options);
}

async function mutuals(userId, targetId) {
    const [user, target] = await Promise.all([
        userById(userId),
        userById(id(targetId))
    ]);
    const [ownFollowing, targetFollowing] = await Promise.all([
        user.getFollowing(options),
        target.getFollowing({ ...options, attributes: ['id'] })
    ]);
    const targetIds = new Set(targetFollowing.map(profile => profile.id));
    return ownFollowing.filter(profile => targetIds.has(profile.id));
}

module.exports = { follow, unfollow, following, followers, mutuals };
