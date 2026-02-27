TECNOLOGIAS

Node.js (versão LTS)
Express
SQLite3
ThunderClient (para testes)
ESTRUTURA DE PASTAS

api-usuarios/ ├── src/ │ ├── app.js │ ├── controllers/ │ │ └── user.controller.js │ ├── services/ │ │ └── user.service.js │ ├── routes/ │ │ └── user.routes.js │ └── database/ │ └── db.js ├── database.sqlite ├── package.json └── package-lock.json

INSTALAÇÃO

Clone ou baixe o projeto
Execute: npm install
COMO EXECUTAR

Execute: node src/app.js

O servidor rodará em: http://localhost:3000

ENDPOINTS

POST /users - Criar usuário Body: { "nome": "João", "email": "joao@email.com" }

GET /users - Listar todos os usuários

GET /users/:id - Buscar usuário por ID

PUT /users/:id - Atualizar usuário Body: { "nome": "João Silva", "status": "ativo" }

DELETE /users/:id - Desativar usuário (soft delete)

CÓDIGOS DE RESPOSTA HTTP

200 - Sucesso 201 - Criado com sucesso 400 - Erro de validação 404 - Recurso não encontrado 500 - Erro interno do servidor

TESTANDO COM THUNDERCLIENT

Criar Usuário
Método: POST
URL: http://localhost:3000/users
Body: { "nome": "Maria Silva", "email": "maria@email.com" }
Listar Usuários
Método: GET
URL: http://localhost:3000/users
Buscar Usuário por ID
Método: GET
URL: http://localhost:3000/users/1
Atualizar Usuário
Método: PUT
URL: http://localhost:3000/users/1
Body: { "nome": "Maria Santos", "status": "ativo" }
Desativar Usuário
Método: DELETE
URL: http://localhost:3000/users/1
MODELAGEM DO BANCO

Tabela: usuarios

id - INTEGER - PRIMARY KEY, AUTOINCREMENT nome - TEXT - NOT NULL email - TEXT - NOT NULL, UNIQUE status - TEXT - NOT NULL, DEFAULT 'ativo' created_at - DATETIME - DEFAULT CURRENT_TIMESTAMP

REQUISITOS TÉCNICOS

Utiliza express.json() para tratamento de JSON
Retorna códigos HTTP corretos (200, 201, 400, 404, 500)
Implementa tratamento básico de erros
Separação clara entre camadas (MVC)
Acesso direto ao banco com sqlite3 (sem ORM)
Soft delete (DELETE altera status para "inativo")
DEPENDÊNCIAS

express
sqlite3

LICENÇA

Este projeto é para fins educacionais.

Desenvolvido por: Nycholas Hayashida Data: 2026
