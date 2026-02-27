const UserService = require('../services/user.service');

const UserController = {
    // POST /users
    async create(req, res) {
        const { nome, email } = req.body;

        // Validação básica
        if (!nome || !email) {
            return res.status(400).json({ error: 'Nome e Email são obrigatórios.' });
        }

        try {
            const id = await UserService.create(nome, email);
            return res.status(201).json({ id, nome, email, status: 'ativo', message: 'Usuário criado com sucesso.' });
        } catch (error) {
            if (error.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'Email já está em uso.' });
            }
            return res.status(500).json({ error: 'Erro interno ao criar usuário.' });
        }
    },

    // GET /users
    async getAll(req, res) {
        try {
            const users = await UserService.findAll();
            return res.status(200).json(users);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao listar usuários.' });
        }
    },

    // GET /users/:id
    async getById(req, res) {
        const { id } = req.params;
        try {
            const user = await UserService.findById(id);
            if (!user) {
                return res.status(404).json({ error: 'Usuário não encontrado.' });
            }
            return res.status(200).json(user);
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao buscar usuário.' });
        }
    },

    // PUT /users/:id
    async update(req, res) {
        const { id } = req.params;
        const { nome, status } = req.body;

        if (!nome || !status) {
            return res.status(400).json({ error: 'Nome e Status são obrigatórios para atualização.' });
        }

        try {
            const changes = await UserService.update(id, nome, status);
            if (changes === 0) {
                return res.status(404).json({ error: 'Usuário não encontrado.' });
            }
            return res.status(200).json({ message: 'Usuário atualizado com sucesso.' });
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao atualizar usuário.' });
        }
    },

    // DELETE /users/:id
    async delete(req, res) {
        const { id } = req.params;
        try {
            const changes = await UserService.delete(id);
            if (changes === 0) {
                return res.status(404).json({ error: 'Usuário não encontrado.' });
            }
            return res.status(200).json({ message: 'Usuário desativado com sucesso.' });
        } catch (error) {
            return res.status(500).json({ error: 'Erro ao desativar usuário.' });
        }
    }
};

module.exports = UserController;