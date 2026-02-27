const db = require('../database/db');

// Promisify para permitir uso de async/await
const runQuery = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
            if (err) reject(err);
            else resolve(this);
        });
    });
};

const getQuery = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
};

const allQuery = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

const UserService = {
    // Criar usuário
    async create(nome, email) {
        const sql = `INSERT INTO usuarios (nome, email, status) VALUES (?, ?, 'ativo')`;
        const result = await runQuery(sql, [nome, email]);
        return result.lastID;
    },

    // Listar todos
    async findAll() {
        const sql = `SELECT * FROM usuarios`;
        return await allQuery(sql);
    },

    // Buscar por ID
    async findById(id) {
        const sql = `SELECT * FROM usuarios WHERE id = ?`;
        return await getQuery(sql, [id]);
    },

    // Atualizar (Nome e Status)
    async update(id, nome, status) {
        const sql = `UPDATE usuarios SET nome = ?, status = ? WHERE id = ?`;
        const result = await runQuery(sql, [nome, status, id]);
        return result.changes;
    },

    // Deletar (Soft Delete - Status inativo)
    async delete(id) {
        const sql = `UPDATE usuarios SET status = 'inativo' WHERE id = ?`;
        const result = await runQuery(sql, [id]);
        return result.changes;
    }
};

module.exports = UserService;