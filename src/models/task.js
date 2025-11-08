module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Task', {
    titulo: DataTypes.STRING,
    status: DataTypes.STRING,
    prioridade: DataTypes.STRING
  });
};