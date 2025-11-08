'use strict';
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Users', [
      {
        nome: 'Nicolas Silva',
        email: 'nicolas@techmanage.com',
        senha: '123456',
        perfil: 'admin',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nome: 'Ana Costa',
        email: 'ana@techmanage.com',
        senha: '654321',
        perfil: 'colaborador',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};