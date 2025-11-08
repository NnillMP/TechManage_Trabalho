'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Projects', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      titulo: Sequelize.STRING,
      descricao: Sequelize.TEXT,
      data_inicio: Sequelize.DATE,
      data_fim: Sequelize.DATE,
      id_usuario: {
        type: Sequelize.INTEGER,
        references: { model: 'Users', key: 'id' },
        onDelete: 'CASCADE'
      },
      createdAt: Sequelize.DATE,
      updatedAt: Sequelize.DATE
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Projects');
  }
};