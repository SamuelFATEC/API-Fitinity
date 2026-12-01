const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { jwtSecret, jwtExpiresIn } = require('../config/auth');

class AuthController {

    async registrar(req, res, next) {
        try {

            const {name, email, password} = req.body;

            if(!name || !email || !password){
                return res.status(400).json({ erro: 'Dados incompletos' })
            }

            if(password.length < 6){
                return res.status(400).json({ erro: 'Senha precisa ter mais de 6 caracteres' })
            }

            const userExists = await User.findOne({where: { email } });
            if(userExists) {
                return res.status(400).json({ erro: 'E-mail já está em uso.' })
            }

            const password_hash = await bcrypt.hash(password, 10);

            const newUser = await User.create({ name, email, password_hash})
            return res.status(201).json({ msg: 'Usuário criado com sucesso', User:{
                name: newUser.name,
                email: newUser.email
            }});
        } catch (error) {
            next(error);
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

            if(!email || !password){
                return res.status(400).json({ erro: 'Email ou senha não preenchidos' });
            }

            const user = await User.findOne({where: { email } });

            if(!user) {
                return res.status(401).json({ erro: 'Credenciais inválidas.' })
            }

            const passwordValid = await bcrypt.compare(password, user.password_hash)

            if(!passwordValid){
                return res.status(401).json({ erro: 'Credenciais inválidas.' })
            }
            
            const tokenJWT = jwt.sign({ id: user.id, email: user.email}, jwtSecret, { expiresIn: jwtExpiresIn });

            // TODO: Implementar autenticação e geração do Token JWT
            return res.status(200).json({ msg: 'Login realizado com sucesso', tokenJWT: tokenJWT, User:{
                email: user.email
            } });
        } catch (error) {
            next(error);
        }
    }

}

module.exports = new AuthController();