const userService = require('../services/user.service');

class UserController {
    /**
     * GET /api/auth/me (Rota Protegida)
     * 
     * Retorna os dados do usuário logado contidos no token que o middleware `autenticar` injetou em `req.User`.
     */
    async me(req, res) {

        try{
            if (!req.user || !req.user.id) {
                return res.status(401).json({erro: 'Usuário não encontrado'});
            }

            const user = await userService.buscarPerfilPorId(req.user.id);

            return res.status(200).json({
                mensagem: 'Sessão atual validada via Token JWT',
                User: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    avatar_url: user.avatar_url,
                    phone: user.phone,
                    instagram_url: user.instagram_url,
                    linkedin_url: user.linkedin_url,
                    show_email: user.show_email,
                    show_phone: user.show_phone,
                    show_instagram: user.show_instagram,
                    show_linkedin: user.show_linkedin,
                    show_posts: user.show_posts
                }
            });
        }
        catch(error) {
            return next(error);
        }
    }

    async atualizar(req, res, next) {
        try {
            const { id } = req.params;
            const userAtualizado = await userService.atualizar(req.user.id, req.body);

            return res.status(200).json({
                mensagem: 'Usuário atualizado com sucesso!',
                user: {
                    id: userAtualizado.id,
                    name: userAtualizado.name,
                    email: userAtualizado.email,
                    avatar_url: userAtualizado.avatar_url,
                    phone: userAtualizado.phone,
                    instagram_url: userAtualizado.instagram_url,
                    linkedin_url: userAtualizado.linkedin_url,
                    show_email: userAtualizado.show_email,
                    show_phone: userAtualizado.show_phone,
                    show_instagram: userAtualizado.show_instagram,
                    show_linkedin: userAtualizado.show_linkedin,
                    show_posts: userAtualizado.show_posts
                }
            });
        } catch(error) {
            return next(error);
        }
    }

    async excluir(req, res, next){
        try {
            if (!req.user || !req.user.id) {
                return res.status(401).json({erro: 'Usuário não autenticado'});
            }

            await userService.excluirUsuario(req.user.id);

            return res.status(200).json({
                mensagem: 'Usuário excluído com sucesso!'
            });
        }
        catch (error) {
            return next(error);
        }
    }

    async uploadAvatar(req, res, next) {
        try{
            if (!req.user || !req.user.id) {
                return res.status(401).json({erro: 'Usuário não autenticado'});
            }

            if(!req.file) {
                return res.status(400).json({erro: 'Envie um arquivo de imagem no campo Avatar.'});
            }

            const avatarUrl = `/uploads/avatars/${req.file.filename}`;
            const userAtualizado = await userService.atualizarAvatar(req.user.id, avatarUrl);

            return res.status(200).json({
                mensagem: 'Foto de perfil atualizada com sucesso!',
                user: {
                    id: userAtualizado.id,
                    name: userAtualizado.name,
                    email: userAtualizado.email,
                    avatar_url: userAtualizado.avatar_url,
                    phone: userAtualizado.phone,
                    instagram_url: userAtualizado.instagram_url,
                    linkedin_url: userAtualizado.linkedin_url,
                    show_email: userAtualizado.show_email,
                    show_phone: userAtualizado.show_phone,
                    show_instagram: userAtualizado.show_instagram,
                    show_linkedin: userAtualizado.show_linkedin,
                    show_posts: userAtualizado.show_posts
                }
            });
        }
        catch (error){
            return next(error);
        }
    }

    async removerAvatar(req, res, next) {
        try{
            if (!req.user || !req.user.id) {
                return res.status(401).json({erro: 'Usuário não encontrado'});
            }

            const userAtualizado = await userService.removerAvatar(req.user.id);

            return res.status(200).json({
                mensagem: 'Foto de perfil removida com sucesso!',
                user: {
                    id: userAtualizado.id,
                    name: userAtualizado.name,
                    email: userAtualizado.email,
                    avatar_url: userAtualizado.avatar_url,
                    phone: userAtualizado.phone,
                    instagram_url: userAtualizado.instagram_url,
                    linkedin_url: userAtualizado.linkedin_url,
                    show_email: userAtualizado.show_email,
                    show_phone: userAtualizado.show_phone,
                    show_instagram: userAtualizado.show_instagram,
                    show_linkedin: userAtualizado.show_linkedin,
                    show_posts: userAtualizado.show_posts
                }
            });
        }
        catch (error){
            return next(error);
        }
    }
}

module.exports = new UserController();