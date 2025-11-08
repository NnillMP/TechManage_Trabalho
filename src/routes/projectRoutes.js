const express = require('express');
const router = express.Router();
const controller = require('../controllers/projectController');

router.post('/', controller.create);         // Criar nova tarefa
router.get('/', controller.findAll);         // Listar todas as tarefas
router.get('/:id', controller.findById);     // Buscar tarefa por ID
router.put('/:id', controller.update);       // Atualizar tarefa
router.delete('/:id', controller.delete);    // Excluir tarefa

module.exports = router;