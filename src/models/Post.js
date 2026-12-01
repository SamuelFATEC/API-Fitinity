const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Post = sequelize.define('Post',{
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    user_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id',
        },
        onDelete: 'CASCADE',
    },
    title: {
        type: DataTypes.STRING(200),
        allowNull: true
    },
    topic: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    image_url: {
        type: DataTypes.STRING(2048),
        allowNull: true
    },
},
{
    tableName: 'posts',
    engine: 'InnoDB',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'ix_posts_author_date',
            fields: ['user_id', 'created_at'],
        },
        {
            name: 'ix_posts_feed',
            fields: ['created_at', 'id'],
        },
        {
            name: 'ix_posts_topic_date',
            fields: ['topic', 'created_at'],
        }
    ]
});

module.exports = Post;