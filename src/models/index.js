const sequelize = require('../config/database');
const User = require('./User');
const Post = require('./Post');
const Comment = require('./Comment');
const Like = require('./Like');
const Follow = require('./Follow');
const Favorite = require('./Favorite');

User.hasMany(Post, {
    foreignKey: 'user_id',
    as: 'posts',
    onDelete: 'CASCADE',
});

Post.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'author',
});

User.hasMany(Comment, {
    foreignKey: 'user_id',
    as: 'comments',
    onDelete: 'CASCADE',
});

Comment.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'author',
});

Post.hasMany(Comment, {
    foreignKey: 'post_id',
    as: 'comments',
    onDelete: 'CASCADE',
});

Comment.belongsTo(User, {
    foreignKey: 'post_id',
    as: 'post',
});

User.belongsToMany(User, {
    through: Like,
    as: 'likedPosts',
    foreignKey: 'user_id',
    otherKey: 'post_id',
});

User.belongsToMany(User, {
    through: Like,
    as: 'likers',
    foreignKey: 'post_id',
    otherKey: 'user_id',
});

User.hasMany(Like, {foreignKey: 'user_id', as: 'likes', onDelete: 'CASCADE'});
Like.belongsTo(User, {foreignKey: 'user_id', as: 'user'});

Post.hasMany(Like, {foreignKey: 'post_id', as: 'likes', onDelete: 'CASCADE'});
Like.belongsTo(Post, {foreignKey: 'post_id', as: 'post'});

User.belongsToMany(User, {
    through: Follow,
    as: 'following',
    foreignKey: 'follower_id',
    otherKey: 'followed_id',
});

User.belongsToMany(User, {
    through: Follow,
    as: 'followers',
    foreignKey: 'followed_id',
    otherKey: 'follower_id',
});

User.belongsToMany(Post, {
    through: Favorite,
    as: 'favoritePosts',
    foreignKey: 'user_id',
    otherKey: 'post_id',
    onDelete: 'CASCADE',
});

User.belongsToMany(User, {
    through: Favorite,
    as: 'favoritedByUsers',
    foreignKey: 'post_id',
    otherKey: 'user_id',
    onDelete: 'CASCADE',
});

User.hasMany(Favorite, {foreignKey: 'user_id', onDelete: 'CASCADE'});
Favorite.belongsTo(User, {foreignKey: 'user_id'});

Post.hasMany(Favorite, {foreignKey: 'post_id', onDelete: 'CASCADE'});
Favorite.belongsTo(Post, {foreignKey: 'post_id'});

module.exports = {
    sequelize,
    User,
    Post,
    Comment,
    Like,
    Follow,
    Favorite
};