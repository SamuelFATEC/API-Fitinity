const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/auth');

const autenticar = (req, res, next) => {

    const authHeader = req.headers.authorization;
    if(!authHeader){
        return res.status(401).json({ erro: 'Token de autenticação não fornecido.'})
    }
    
    const partes = authHeader.split(' ');

    if (partes.length !== 2 || partes[0] !== 'Bearer' || !partes[1]) {
        return res.status(401).json({ erro: 'Formato de token inválido. Use: Bearer <token>'})
    }

    const token = partes[1];

    try {
        const decodificado = jwt.verify(token, jwtSecret)
        req.user = {
            id : decodificado.id,
            email: decodificado.email};

        return next();
    } catch (error) {
        if(error.name === 'TokenExpiredError'){
            return res.status(401).json({ erro: 'Token expirado. Por favor, faça login novamente.'})
        }
        else {
             return res.status(401).json({ erro: 'Token inválido ou adulterado.'})
        }
    }
};

const autorizar = () => {
    return (req, res, next) => {
        const user = req.user;
        if(!user){
            return res.status(401).json({ erro: 'Usuário não autenticado.'})
        }
        return next();
    };
};

module.exports = {
    autenticar,
    autorizar
};
