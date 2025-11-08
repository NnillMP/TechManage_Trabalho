require('dotenv').config();
const express = require('express');
const app = express();
const { sequelize } = require('./src/models');

app.use(express.json());

app.use('/users', require('./src/routes/userRoutes'));
app.use('/projects', require('./src/routes/projectRoutes'));
app.use('/tasks', require('./src/routes/taskRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  await sequelize.sync();
  console.log(`Servidor rodando na porta ${PORT}`);
});