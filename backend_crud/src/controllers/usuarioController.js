const pool = require('../config/db');

const listarUsuarios = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM usuarios ORDER BY id ASC');
        res.status(200).json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: 'Erro ao buscar usuários' });
    }
};

const criarUsuario = async (req, res) => {
    const { nome, email } = req.body;
    try {
        const query = 'INSERT INTO usuarios (nome, email) VALUES ($1, $2) RETURNING *';
        const result = await pool.query(query, [nome, email]);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: 'Erro ao buscar usuários' });
    }
};

const atualizarUsuario = async (req, res) => {
    const { id } = req.params;
    const { nome, email } = req.body;
    try {
        const query = 'UPDATE usuarios SET nome = $2, email = $3 WHERE id = $1 RETURNING *';
        const result = await pool.query(query, [id, nome, email]);

        if (result.rowCount === 0) {
            return res.status(404).json({ erro: 'Usuário não encontrado' });
        }

        res.status(200).json({ mensagem: 'Usuário atualizado', usuario: result.rows[0] });

    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: 'Erro ao atualizar usuario' })
    }
}

const deletarUsuario = async (req, res) => {
    const { id } = req.params;
    try {
        const query = 'DELETE FROM usuarios WHERE id = $1 RETURNING *'
        const result = await pool.query(query, [id]);

        if (result.rowCount === 0) {
            return res.status(404).json({ erro: 'Usuário não encontrado' });
        }

        res.status(200).json({ mensagem: 'Usuário deletado', usuario: result.rows[0] });

    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: 'Erro ao apagar usuario' })
    }
}

module.exports = {
    listarUsuarios,
    criarUsuario,
    atualizarUsuario,
    deletarUsuario
};
