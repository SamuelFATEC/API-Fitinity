const express = require('express');
const runSchema = require('./config/runSchema');
const sequelize = require('./config/database');
const app = require('../src/app');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try{
        // Criando o Banco de Dados e as Tabelas
        await runSchema();

        // Autenticando Sequelize no banco criado
        await sequelize.authenticate();

        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
            console.log(`Documentação em: http://localhost:3000/api-docs/`)
        });
    }
    catch (err) {
        console.error('Erro na inicialização', err);
        process.exit(1);
    }
}

startServer();