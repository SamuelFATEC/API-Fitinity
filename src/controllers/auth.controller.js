const authService = require('../services/auth.services');

class AuthController {

    async registrar(req, res, next) {
        try {

            const {name, email, password} = req.body;

            const user = await authService.register({name, email, password});

            return res.status(201).json({ msg: 'Usuário criado com sucesso',user});
        } catch(error) {
            return next(error);
        }
    }

    /**
     * POST /api/auth/login
     * 
     * Passos a implementar:
     * 1. Extrair email e password_hash de req.body.
     * 2. Validar se email e password_hash foram preenchidos (retornar 400 se faltar).
     * 3. Buscar o usuário pelo e-mail com User.findOne({ where: { email } }).
     *    Se não encontrar, retornar 401 'Credenciais inválidas.' (dica: não diga se o erro foi no e-mail ou na password_hash por segurança!).
     * 4. Comparar a password_hash digitada com o hash salvo no banco via bcrypt.compare(password_hash, User.password_hash).
     *    Se não bater, retornar 401 'Credenciais inválidas.'.
     * 5. Gerar o token JWT via jwt.sign({ id: User.id, email: User.email, role: User.role }, jwtSecret, { expiresIn: jwtExpiresIn }).
     * 6. Retornar status 200 com a mensagem de sucesso, o token JWT gerado e os dados públicos do usuário.
     */
    async login(req, res, next) {
        try {
            const {email, password} = req.body;
            const result = await authService.login({email, password});

            return res.status(200).json({ msg: 'Login realizado com sucesso', tokenJWT: result.tokenJWT, user: result.user} );
        } catch(error) {
            return next(error);
        }
    }

}

module.exports = new AuthController();