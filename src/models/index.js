const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    port: process.env.DB_PORT
  }
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require('./user')(sequelize, Sequelize.DataTypes);
db.Project = require('./project')(sequelize, Sequelize.DataTypes);
db.Task = require('./task')(sequelize, Sequelize.DataTypes);

db.User.hasMany(db.Project, { foreignKey: 'id_usuario' });
db.Project.belongsTo(db.User, { foreignKey: 'id_usuario' });

db.Project.hasMany(db.Task, { foreignKey: 'id_projeto' });
db.Task.belongsTo(db.Project, { foreignKey: 'id_projeto' });

module.exports = db;