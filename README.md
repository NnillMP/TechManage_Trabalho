Sistema de gerenciamento de usuários, projetos e tarefas com Node.js, Express, Sequelize e MySQL.

Nomes: Nicolas Nill 03346909; 
João Phelipe 03344279

Tecnologias utilizadas
- Node.js
- Express
- Sequelize ORM
- MySQL
- dotenv
- Thunder Client (para testes)

 Instalação
- Clone o repositório:
git clone https://github.com/NnillMP/TechManage_Trabalho.git
cd Trabalho_Tech


- Instale as dependências:
npm install


- Configure o arquivo .env:
Crie um arquivo .env na raiz com os seguintes campos:
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=techmanage_db
DB_PORT=3306
PORT=3000


🗃️ Banco de dados
- Crie o banco no MySQL:
CREATE DATABASE techmanage_db;



🧪 Testes com Thunder Client (opicional)
Use o Thunder Client no VS Code para testar
👤 Usuários
- GET /users → Listar todos
- GET /users/:id → Buscar por ID
- POST /users → Criar
- PUT /users/:id → Atualizar
- DELETE /users/:id → Excluir

O mesmo se aplica ao Project e Tasks;


