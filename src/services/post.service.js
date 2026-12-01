const { Op } = require('sequelize');
const images = require('../middlewares/post-image.middleware');
const { sequelize, Post, User, Like } = require('../models');
const { fail, id, content } = require('../routes/community.validation');

const author = { model: User, as: 'author', attributes: ['id', 'name', 'avatar_url'] };

function fields(body, creating = false, hasImage = false) {
    const data = {};
    if (creating || Object.hasOwn(body, 'content')) data.content = content(body.content);
    const limits = { title: 200, topic: 100, image_url: 2048 };
    for (const [key, limit] of Object.entries(limits)) {
        if (!Object.hasOwn(body, key)) continue;
        const value = body[key];
        if (value !== null && (typeof value !== 'string' || value.trim().length > limit)) {
            fail(400, `Valor inválido para ${key}.`);
        }
        if (key === 'image_url' && value?.trim() && !/^https?:\/\/[^\s]+$/i.test(value.trim())) {
            fail(400, 'Informe uma URL HTTP ou HTTPS para a imagem.');
        }
        data[key] = value?.trim() || null;
    }
    if (!hasImage && !Object.keys(data).length) fail(400, 'Informe um campo para atualizar.');
    return data;
}

async function visiblePost(postId, userId) {
    const post = await Post.findByPk(id(postId), {
        include: [{ ...author, attributes: [...author.attributes, 'show_posts'] }]
    });
    if (!post || (!post.author.show_posts && post.user_id !== userId)) {
        fail(404, 'Publicação não encontrada.');
    }
    return post;
}

async function ownPost(postId, userId, transaction) {
    const post = await Post.findByPk(id(postId), { transaction, lock: transaction.LOCK.UPDATE });
    if (!post) fail(404, 'Publicação não encontrada.');
    if (post.user_id !== userId) fail(403, 'A publicação pertence a outro usuário.');
    return post;
}

async function create(userId, body, file) {
    const data = fields(body ?? {}, true);
    const image = file ? await images.save(file) : null;
    try {
        return await Post.create({ ...data, ...(image && { image_url: image }), user_id: userId });
    } catch (error) {
        await images.remove(image);
        throw error;
    }
}

async function list(userId) {
    const posts = await Post.findAll({
        include: [author],
        where: { [Op.or]: [{ user_id: userId }, { '$author.show_posts$': 1 }] },
        order: [['created_at', 'DESC'], ['id', 'DESC']]
    });
    return posts;
}

async function get(postId, userId) {
    const post = (await visiblePost(postId, userId)).toJSON();
    delete post.author.show_posts;
    return post;
}

async function update(postId, userId, body, file) {
    let image;
    let previousImage;
    let post;
    try {
        await sequelize.transaction(async transaction => {
            post = await ownPost(postId, userId, transaction);
            const data = fields(body ?? {}, false, Boolean(file));
            if (file) {
                image = await images.save(file);
                data.image_url = image;
            }
            if (Object.hasOwn(data, 'image_url')) previousImage = post.image_url;
            await post.update(data, { transaction });
        });
    } catch (error) {
        await images.remove(image);
        throw error;
    }
    await images.remove(previousImage);
    return post;
}

async function remove(postId, userId) {
    const image = await sequelize.transaction(async transaction => {
        const post = await ownPost(postId, userId, transaction);
        await post.destroy({ transaction });
        return post.image_url;
    });
    await images.remove(image);
}

async function getImage(imageName, userId) {
    const url = images.prefix + imageName;
    const name = images.localName(url);
    if (!name) fail(404, 'Imagem não encontrada.');

    const post = await Post.findOne({
        where: { image_url: url },
        include: [{ model: User, as: 'author', attributes: ['show_posts'] }]
    });
    if (!post || (!post.author.show_posts && post.user_id !== userId)) {
        fail(404, 'Imagem não encontrada.');
    }
    return name;
}

async function like(postId, userId) {
    const post = await visiblePost(postId, userId);
    const [like, created] = await Like.findOrCreate({
        where: { user_id: userId, post_id: post.id }
    });
    return { like, created };
}

async function unlike(postId, userId) {
    const post = await visiblePost(postId, userId);
    await Like.destroy({ where: { user_id: userId, post_id: post.id } });
}

module.exports = { create, list, get, update, remove, like, unlike, visiblePost, getImage };
