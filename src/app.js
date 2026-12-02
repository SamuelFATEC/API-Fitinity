const express = require('express');
const routes = require('./routes');
const errorMiddleware = require('./middlewares/error.middleware');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const app = express();

// Middlewares globais
app.use(express.json());

app.use('/uploads', express.static(path.resolve(__dirname, '../uploads')));

// Rotas da API
app.use('/api', routes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/', (req, res) => res.redirect('/api'));

// Rota não encontrada (404)
app.use((req, res) => {
    res.status(404).json({ erro: `Rota ${req.method} ${req.originalUrl} não encontrada.` });
});

// Middleware Centralizado de Tratamento de Erros
app.use((err, req, res, next) => {
    console.error('⚠️ [Error Handler]:', err.message);

    // Tratamento para JSON malformado enviado pelo cliente
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            erro: 'JSON malformado ou com erro de sintaxe. Verifique o corpo da requisição.'
        });
    }

    return next(err);
});

// Middleware global de erro
app.use(errorMiddleware);

module.exports = app;