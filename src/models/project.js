module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Project', {
    titulo: DataTypes.STRING,
    descricao: DataTypes.TEXT,
    data_inicio: DataTypes.DATE,
    data_fim: DataTypes.DATE
  });
};