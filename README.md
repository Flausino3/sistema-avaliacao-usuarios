# sistema-avaliacao-usuarios

Projeto full-stack de avaliação de usuários desenvolvido com Node.js, Express, Sequelize, PostgreSQL, React e Vite.

## Objetivo

Gerenciar usuários e evoluir o sistema para um fluxo completo de avaliação, mantendo código organizado e boas práticas de versionamento (Git Flow e Conventional Commits).

## Tecnologias

* **Back-end:** Node.js, Express, Sequelize (ORM) e PostgreSQL
* **Front-end:** React e Vite

## Estrutura

```text
sistema-avaliacao-usuarios/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── models/
│       └── routes/
└── frontend/
    └── src/
        ├── features/
        └── services/
```

## Rotas Back-end

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/users` | Cadastra um usuário |
| `GET` | `/api/users` | Lista todos os usuários |
| `GET` | `/api/users/:id` | Busca um usuário por ID |
| `PUT` | `/api/users/:id` | Atualiza um usuário |
| `DELETE` | `/api/users/:id` | Remove um usuário |

## Como rodar

### Back-end (porta 3000)

1. Entre na pasta `backend` e instale as dependências:

   ```bash
   cd backend
   npm install
   ```
2. Configure o arquivo `.env` com as variáveis de conexão do seu PostgreSQL local (host, porta, usuário, senha e nome do banco).
3. Inicie o servidor:

   ```bash
   npm run dev
   ```

### Front-end (porta 5173)

```bash
cd frontend
npm install
npm run dev
```