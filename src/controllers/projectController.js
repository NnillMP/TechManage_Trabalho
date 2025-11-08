const { Project } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      const project = await Project.create(req.body);
      res.status(201).json(project);
    } catch (err) {
      res.status(400).json({ error: 'Erro ao criar projeto', details: err });
    }
  },

  async findAll(req, res) {
    const projects = await Project.findAll();
    res.json(projects);
  },

  async findById(req, res) {
    const project = await Project.findByPk(req.params.id);
    project ? res.json(project) : res.status(404).json({ error: 'Projeto não encontrado' });
  },

  async update(req, res) {
    const [updated] = await Project.update(req.body, { where: { id: req.params.id } });
    updated ? res.json({ message: 'Projeto atualizado' }) : res.status(404).json({ error: 'Projeto não encontrado' });
  },

  async delete(req, res) {
    const deleted = await Project.destroy({ where: { id: req.params.id } });
    deleted ? res.json({ message: 'Projeto excluído' }) : res.status(404).json({ error: 'Projeto não encontrado' });
  }
};