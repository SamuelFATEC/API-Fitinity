const {User} = require('../models');

class UserService {
    async buscarPerfilPorId(userId) {
            const user = await User.findByPk(userId, {
            attributes: { exclude: ['password_hash']}
        });

        if(!user) {
            const error = new Error('Usuário não encontrado.');
            error.statusCode = 404;
            throw error;
        }
        return user;
    }

    
    // PUT /api/users/:id (Atualiza dados de um user)
    async atualizar(userId, dados) {
            const user = await User.findByPk(userId, {
            attributes: { exclude: ['password_hash']}
        });

        if(!user) {
            const error = new Error('Usuário não encontrado.');
            error.statusCode = 404;
            throw error;
        }
        
        const camposPermitidos = {
            name: dados.name,
            email: dados.email,
            avatar_url: dados.avatar_url,
            phone: dados.phone,
            instagram_url: dados.instagram_url,
            linkedin_url: dados.linkedin_url,
            show_email: dados.show_email,
            show_phone: dados.show_phone,
            show_instagram: dados.show_instagram,
            show_linkedin: dados.show_linkedin,
            show_posts: dados.show_posts
        };

        const payload = Object.fromEntries(
            Object.entries(camposPermitidos).filter(([, valor]) => valor !== undefined)
        );

        try{
            await user.update(payload);
            return user;
        }
        catch (error) {
            if(error.name === 'SequelizeUniqueConstraintError') {
                const conflictError = new Error('E-mail já pertence a outro usuário.');
                conflictError.statusCode= 400;
                throw new conflictError;
            }
            throw error;
        }
    }

    async atualizarAvatar(userId, avatarUrl) {
        const user = await User.findByPk(userId, {
            attributes: {exclude: ['password_hash']}
        });

        if(!user) {
            const error = new Error('Usuário não encontrado.');
            error.statusCode = 404;
            throw error;
        }

        await user.update({avatar_url: avatarUrl});
        return user;
    }
}

module.exports = new UserService();