const { DataTypes, literal } = require('sequelize');
const sequelize = require('../config/database');

const Follow = sequelize.define('Follow',{
    follower_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id',
        },
        onDelete: 'CASCADE',
    },
    followed_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id',
        },
        onDelete: 'CASCADE',
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: literal('CURRENT_TIMESTAMP'),
    },
},
{
    tableName: 'follows',
    engine: 'InnoDB',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
        {
            name: 'ix_follows_followed',
            fields: ['followed_id', 'follower_id'],
        }
    ],
    validate: {
        notSelfFollow() {
        if (this.follower_id === this.followed_id) {
            throw new Error ('Um usuário não pode seguir a si mesmo.');
            }
        },
    }
});

module.exports = Follow;