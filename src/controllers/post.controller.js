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

async function visiblePost(req) {
    const post = await Post.findByPk(id(req.params.id), {
        include: [{ ...author, attributes: [...author.attributes, 'show_posts'] }]
    });
    if (!post || (!post.author.show_posts && post.user_id !== req.user.id)) {
        fail(404, 'Publicação não encontrada.');
    }
    return post;
}

async function ownPost(req, transaction) {
    const post = await Post.findByPk(id(req.params.id), { transaction, lock: transaction.LOCK.UPDATE });
    if (!post) fail(404, 'Publicação não encontrada.');
    if (post.user_id !== req.user.id) fail(403, 'A publicação pertence a outro usuário.');
    return post;
}

async function create(req, res) {
    const data = fields(req.body ?? {}, true);
    const image = req.file ? await images.save(req.file) : null;
    try {
        const post = await Post.create({ ...data, ...(image && { image_url: image }), user_id: req.user.id });
        res.status(201).json(post);
    } catch (error) {
        await images.remove(image);
        throw error;
    }
}

async function list(req, res) {
    const posts = await Post.findAll({
        include: [author],
        where: { [Op.or]: [{ user_id: req.user.id }, { '$author.show_posts$': 1 }] },
        order: [['created_at', 'DESC'], ['id', 'DESC']]
    });
    res.json(posts);
}

async function get(req, res) {
    const post = (await visiblePost(req)).toJSON();
    delete post.author.show_posts;
    res.json(post);
}

async function update(req, res) {
    let image;
    let previousImage;
    let post;
    try {
        await sequelize.transaction(async transaction => {
            post = await ownPost(req, transaction);
            const data = fields(req.body ?? {}, false, Boolean(req.file));
            if (req.file) {
                image = await images.save(req.file);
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
    res.json(post);
}

async function remove(req, res) {
    const image = await sequelize.transaction(async transaction => {
        const post = await ownPost(req, transaction);
        await post.destroy({ transaction });
        return post.image_url;
    });
    await images.remove(image);
    res.sendStatus(204);
}

async function getImage(req, res, next) {
    const url = images.prefix + req.params.name;
    const name = images.localName(url);
    if (!name) fail(404, 'Imagem não encontrada.');

    const post = await Post.findOne({
        where: { image_url: url },
        include: [{ model: User, as: 'author', attributes: ['show_posts'] }]
    });
    if (!post || (!post.author.show_posts && post.user_id !== req.user.id)) {
        fail(404, 'Imagem não encontrada.');
    }
    res.set('Cache-Control', 'private, no-store');
    res.sendFile(name, { root: images.directory }, next);
}

async function like(req, res) {
    const post = await visiblePost(req);
    const [like, created] = await Like.findOrCreate({
        where: { user_id: req.user.id, post_id: post.id }
    });
    res.status(created ? 201 : 200).json(like);
}

async function unlike(req, res) {
    const post = await visiblePost(req);
    await Like.destroy({ where: { user_id: req.user.id, post_id: post.id } });
    res.sendStatus(204);
}

module.exports = { create, list, get, update, remove, like, unlike, visiblePost, getImage };
