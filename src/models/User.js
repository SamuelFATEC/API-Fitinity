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
    passwordHash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    avatarUrl: {
        type: DataTypes.STRING(2048),
        allowNull: true
    },
    phone: {
        type: DataTypes.STRING(32),
        allowNull: true
    },
    instagramUrl: {
        type: DataTypes.STRING(2048),
        allowNull: true
    },
    linkedinUrl: {
        type: DataTypes.STRING(2048),
        allowNull: true
    },
    showEmail: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0
    },
    showPhone: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0
    },
    showInstagram: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0
    },
    showLinkedin: {
        type: DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0
    },
    showPosts: {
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