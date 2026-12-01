const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

async function runSchema() {
    const sqlPath = path.resolve(__dirname, '../../database/db_fitinity.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD ?? '',
        multipleStatements: true,
    });

    try {
        await connection.query(sql);
        console.log('Script SQL executado com sucesso')
        }
        finally {
        await connection.end();
        }
}

module.exports = runSchema;