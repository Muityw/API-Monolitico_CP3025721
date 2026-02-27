const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Define o caminho para o banco de dados
const dbPath = path.resolve(__dirname, '..', '..', 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Erro ao conectar no banco de dados:', err.message);
    } else {
        console.log('Conexão estabelecida com o SQLite.');
    }
});

// Criação da tabela 'usuarios' caso não exista
const createTable = () => {
    const sql = `
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            status TEXT NOT NULL DEFAULT 'ativo',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `;
    db.run(sql);
};

createTable();

module.exports = db;