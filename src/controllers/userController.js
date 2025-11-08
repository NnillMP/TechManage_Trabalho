const { User } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      const user = await User.create(req.body);
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: 'Erro ao criar usuário', details: err });
    }
  },

  async findAll(req, res) {
    const users = await User.findAll();
    res.json(users);
  },

  async findById(req, res) {
    const user = await User.findByPk(req.params.id);
    user ? res.json(user) : res.status(404).json({ error: 'Usuário não encontrado' });
  },

  async update(req, res) {
    const [updated] = await User.update(req.body, { where: { id: req.params.id } });
    updated ? res.json({ message: 'Usuário atualizado' }) : res.status(404).json({ error: 'Usuário não encontrado' });
  },

  async delete(req, res) {
    const deleted = await User.destroy({ where: { id: req.params.id } });
    deleted ? res.json({ message: 'Usuário excluído' }) : res.status(404).json({ error: 'Usuário não encontrado' });
  }
};