# Biblioteca API

API REST para gerenciamento de usuários, categorias, livros e empréstimos de uma biblioteca.

O sistema permite controlar empréstimos de livros, impedir empréstimos duplicados do mesmo livro e registrar devoluções.

## Tecnologias utilizadas

- Node.js
- TypeScript
- Express.js
- Prisma ORM
- MySQL / MariaDB
- Zod
- bcryptjs
- jsonwebtoken
- dotenv
- CORS

## Regras de negócio

- Apenas usuários autenticados acessam rotas protegidas.
- Usuários `admin` gerenciam usuários, categorias, livros e empréstimos.
- Usuários `client` podem consultar livros e solicitar empréstimos.
- Cada livro possui apenas 1 exemplar.
- Um livro só pode ter 1 empréstimo ativo por vez.
- Um usuário pode ter no máximo 3 empréstimos ativos.
- A data final do empréstimo é calculada automaticamente com prazo de 7 dias.
- Ao devolver um livro, o empréstimo é finalizado e recebe `returnedAt`.
- Não é possível remover usuário ou livro com empréstimo ativo.
- Não é possível remover empréstimo já finalizado.

## Como executar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`.

Exemplo:

```env
DATABASE_URL="mysql://root@127.0.0.1:3307/weddingpass"

DATABASE_HOST="127.0.0.1"
DATABASE_PORT=3307
DATABASE_USER="root"
DATABASE_PASSWORD=""
DATABASE_NAME="weddingpass"

PORT=3000

JWT_SECRET="chave_secreta"
```

### 3. Criar o banco de dados

Crie o banco no MySQL Workbench ou phpMyAdmin.

Exemplo:

```sql
CREATE DATABASE weddingpass;
```

### 4. Rodar migrations

```bash
npx prisma migrate dev
```

### 5. Gerar Prisma Client

```bash
npx prisma generate
```

### 6. Rodar seed

```bash
npm run seed
```

Esse comando cria usuários iniciais para teste:

| Role | Email | Senha |
|---|---|---|
| Admin | `admin@email.com` | `123456` |
| Client | `client@email.com` | `123456` |

### 7. Iniciar servidor

```bash
npm run dev
```

A API ficará disponível em:

```txt
http://localhost:3333
```

## Autenticação

Para acessar rotas protegidas, faça login:

```http
POST /login
```

Body JSON:

```json
{
  "email": "admin@email.com",
  "password": "123456"
}
```

Copie o token gerado.

Nas rotas protegidas, envie o token no header:

```txt
Authorization: Bearer TOKEN_GERADO_AQUI
```

## Rotas principais

### Auth

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/login` | Público | Realiza login e retorna token JWT |

### Users

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/users` | Admin | Lista todos os usuários |
| GET | `/users/:id` | Admin | Busca um usuário por ID |
| POST | `/users` | Admin | Cria um novo usuário |
| PUT | `/users/:id` | Admin | Atualiza um usuário |
| DELETE | `/users/:id` | Admin | Remove um usuário |

### Categories

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/categories` | Admin | Lista todas as categorias |
| GET | `/categories/:id` | Admin | Busca uma categoria por ID |
| POST | `/categories` | Admin | Cria uma nova categoria |
| PUT | `/categories/:id` | Admin | Atualiza uma categoria |
| DELETE | `/categories/:id` | Admin | Remove uma categoria |

### Books

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/books` | Admin/Client | Lista todos os livros |
| GET | `/books/:id` | Admin/Client | Busca um livro por ID |
| POST | `/books` | Admin | Cria um novo livro |
| PUT | `/books/:id` | Admin | Atualiza um livro |
| DELETE | `/books/:id` | Admin | Remove um livro |

### Loans

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/loans` | Admin | Lista todos os empréstimos |
| GET | `/loans/:id` | Admin | Busca um empréstimo por ID |
| POST | `/loans` | Admin/Client | Cria um novo empréstimo |
| PUT | `/loans/:id/return` | Admin | Registra a devolução de um livro |
| DELETE | `/loans/:id` | Admin | Cancela/remove um empréstimo ativo |

## Exemplos de requisições

### Criar usuário

> Esta rota exige token de usuário `admin`.

```http
POST /users
```

Body JSON:

```json
{
  "name": "Admin Teste",
  "email": "admin@email.com",
  "password": "123456",
  "role": "admin"
}
```

### Criar categoria

```http
POST /categories
```

Body JSON:

```json
{
  "name": "Romance"
}
```

### Criar livro

```http
POST /books
```

Body JSON:

```json
{
  "title": "Dom Casmurro",
  "description": "Clássico da literatura brasileira",
  "author": "Machado de Assis",
  "categoryId": "uuid-da-categoria"
}
```

### Criar empréstimo

```http
POST /loans
```

Headers:

```txt
Authorization: Bearer TOKEN_GERADO_AQUI
```

Body JSON:

```json
{
  "bookId": "uuid-do-livro"
}
```

O usuário responsável pelo empréstimo é identificado automaticamente pelo token JWT.

### Devolver livro

```http
PUT /loans/:id/return
```

Essa rota finaliza o empréstimo, altera `isActive` para `false` e registra a data de devolução em `returnedAt`.

## Estrutura do projeto

```txt
src/
  controllers/
    auth.controller.ts
    user.controller.ts
    category.controller.ts
    book.controller.ts
    loan.controller.ts

  lib/
    prisma.ts

  middleware/
    auth.ts

  router.ts
  server.ts

prisma/
  schema.prisma
  migrations/
```

## Observações

- O arquivo `.env` não deve ser enviado ao GitHub.
- O arquivo `.env.example` serve como modelo para configuração do ambiente.
- As senhas dos usuários são armazenadas com hash usando `bcryptjs`.
- A autenticação é feita com JWT.
- O token deve ser enviado no header `Authorization` usando o padrão `Bearer`.
- O Prisma é utilizado para comunicação com o banco de dados.
- As validações dos dados de entrada são feitas com Zod.
- O sistema impede que um livro tenha mais de um empréstimo ativo ao mesmo tempo.
- O sistema impede que um usuário tenha mais de 3 empréstimos ativos.

## Autor

Giordano Soares

Desenvolvido para atividade prática de API REST com TypeScript, Express.js, Prisma ORM e MySQL.