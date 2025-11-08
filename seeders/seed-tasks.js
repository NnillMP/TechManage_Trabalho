'use strict';
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Tasks', [
      {
        titulo: 'Modelagem do banco',
        status: 'concluída',
        prioridade: 'alta',
        id_projeto: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        titulo: 'Criação das rotas',
        status: 'pendente',
        prioridade: 'média',
        id_projeto: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Tasks', null, {});
  }
};