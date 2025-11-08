module.exports = (sequelize, DataTypes) => {
  return sequelize.define('User', {
    nome: DataTypes.STRING,
    email: DataTypes.STRING,
    senha: DataTypes.STRING,
    perfil: DataTypes.STRING
  });
};