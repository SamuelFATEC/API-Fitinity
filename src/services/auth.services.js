const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const {jwtSecret, jwtExpiresIn} = require('../config/auth');

function criarErro(mensagem, statusCode) {
    const error = new Error(mensagem);
    error.statusCode = statusCode;
    return error;
}

class AuthService {
    async register({name, email, password}) {
        if(!name || !email || !password){
               throw criarErro('Dados incompletos', 400);
        }
        if (password.length < 6){
            throw criarErro('Senha precisa ter pelo menos 6 caracteres', 400);
        }

        const userExists = await User.findOne({where: {email}});
        if (userExists){
            throw criarErro('E-mail já está em uso.', 400);
        }

        const password_hash = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password_hash
        })

        return {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        };
    }

    async login({email, password}) {
        if(!email || !password) {
            throw criarErro('Email ou senha não preenchidos', 400);
        }

        const user = await User.findOne({where: {email}});
        if(!user){
            throw criarErro('Credenciais inválidas', 401);
        }
        
        const passwordValid = await bcrypt.compare(password, user.password_hash);
        if(!passwordValid) {
            throw criarErro('Credenciais inválidas', 401)
        }

        const tokenJWT = jwt.sign(
            {id: user.id, email: user.email},
            jwtSecret,
            {expiresIn: jwtExpiresIn}
        );

        return {
            tokenJWT,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        };
    }
}

module.exports = new AuthService();