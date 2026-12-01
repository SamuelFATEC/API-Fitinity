const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User',{
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING(120),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(254),
        allowNull: false,
        validate: {
            isEmail: {msg: 'Formato de e-mail inválido,'}
        }
    },
    password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    avatar_url: {
        type: DataTypes.STRING(2048),
        allowNull: true
    },
    phone: {
        type: DataTypes.STRING(32),
        allowNull: true
    },
    instagram_url: {
        type: DataTypes.STRING(2048),
        allowNull: true
    },
    linkedin_url: {
        type: DataTypes.STRING(2048),
        allowNull: true
    },
    show_email: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0
    },
    show_phone: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0
    },
    show_instagram: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0
    },
    show_linkedin: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0
    },
    show_posts: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 1
    },
},
{
    tableName: 'users',
    engine: 'InnoDB',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'uq_users_email',
            unique: true,
            fields: ['email'],
        }
    ]
});

module.exports = User;