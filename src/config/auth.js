module.exports = {
    jwtSecret: process.env.JWT_SECRET || 'chave_secreta_super_segura_fatec_2026',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '15m'
};