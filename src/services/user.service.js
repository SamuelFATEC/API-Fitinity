const {User} = require('../models');
const path = require('path');
const fs = require('fs').promises;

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

    async excluirUsuario(userId) {
        const user = await User.findByPk(userId, {
            attributes: {exclude: ['password_hash']}
        });

        if(!user) {
            const error = new Error('Usuário não encontrado.');
            error.statusCode = 404;
            throw error;
        }

        const avatarAntigo = user.avatarUrl;

        await user.destroy();

        if (avatarAntigo) {
            await this.apagarArquivoAntigo(avatarAntigo);
        }

        return {id: userId};
    }

    async apagarArquivoAntigo(avatarUrl) {
        if (!avatarUrl || typeof avatarUrl !== 'string' || !avatarUrl.startsWith('/uploads/')){
            return;
        }
        
        const pastaBase = path.resolve(__dirname, '../../uploads');
        const relativo = avatarUrl.replace(/^\/+/, '');
        const caminhoArquivo = path.resolve(__dirname, '../../', relativo);

        if(!caminhoArquivo.startsWith(pastaBase + path.sep)) {
            return;
        }

        try{
            await fs.unlink(caminhoArquivo);
        }
        catch (err) {
            if (err.code !== 'ENOENT') {
                throw err;
            }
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

        const avatarAntigo = user.avatar_url;

        await user.update({avatar_url: avatarUrl});

        if (avatarAntigo && avatarAntigo !== avatarUrl) {
            await this.apagarArquivoAntigo(avatarAntigo);
        }

        return user;
    }

    async removerAvatar(userId) {
        const user = await User.findByPk(userId, {
            attributes: {exclude: ['password_hash']}
        });

        if(!user) {
            const error = new Error('Usuário não encontrado.');
            error.statusCode = 404;
            throw error;
        }

        if(!user.avatar_url) {
            const error = new Error('Usuário não possui foto de perfil para remover.');
            error.statusCode = 400;
            throw error;
        }

        const relativo = user.avatar_url.replace(/^\/+/, '');
        const caminhoArquivo = path.resolve(__dirname, '../../', relativo);
        const pastaBase = path.resolve(__dirname, '../../uploads');

        if(caminhoArquivo.startsWith(pastaBase + path.sep)) {
            try {
                await fs.unlink(caminhoArquivo);
            }
            catch (err) {
                if (err.code !== 'ENOENT') {
                    throw err;
                }
            }
        }

        await user.update({avatar_url : null});
        return user;

    }
}

module.exports = new UserService();