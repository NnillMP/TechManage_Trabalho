const { Task } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      const task = await Task.create(req.body);
      res.status(201).json(task);
    } catch (err) {
      res.status(400).json({ error: 'Erro ao criar tarefa', details: err });
    }
  },

  async findAll(req, res) {
    const tasks = await Task.findAll();
    res.json(tasks);
  },

  async findById(req, res) {
    const task = await Task.findByPk(req.params.id);
    task ? res.json(task) : res.status(404).json({ error: 'Tarefa não encontrada' });
  },

  async update(req, res) {
    const [updated] = await Task.update(req.body, { where: { id: req.params.id } });
    updated ? res.json({ message: 'Tarefa atualizada' }) : res.status(404).json({ error: 'Tarefa não encontrada' });
  },

  async delete(req, res) {
    const deleted = await Task.destroy({ where: { id: req.params.id } });
    deleted ? res.json({ message: 'Tarefa excluída' }) : res.status(404).json({ error: 'Tarefa não encontrada' });
  }
};