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

    console.error(err);
    return res.status(500).json({
        erro: 'Erro interno do servidor.'
    });
};

module.exports = errorMiddleware;