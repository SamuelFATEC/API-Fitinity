const multer = require('multer');

const errorMiddleware = (err, req, res, next) => {
    if(err.statusCode) {
        return res.status(err.statusCode).json({
            erro: err.message
        });
    }

    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({
            erro: 'Registro duplicado ou já existente'
        });
    }

    if(err.name === 'SequelizeValidationError') {
        const detalhes = err.errors ? err.errors.map((e) => e.message) : undefined;
        return res.status(400).json({
            erro: 'Dados inválidos.',
            detalhes
        });
    }

    if(err instanceof multer.MulterError) {
        if(err.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json({erro: 'Arquivo excede o limite de 2 MB.'});
        }
        return res.status(400).json({erro: `Erro no upload: ${err.message}`});
    }

    console.error(err);
    return res.status(500).json({
        erro: 'Erro interno do servidor.'
    });
};

module.exports = errorMiddleware;