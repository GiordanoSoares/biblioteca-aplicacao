# Sistema de Biblioteca

Sistema full stack para gerenciamento de biblioteca, com autenticação, controle de livros, categorias, usuários e reservas/empréstimos.

O projeto possui front-end em Next.js e back-end em Node.js/Express, com banco de dados MySQL/MariaDB e Prisma ORM.

---

## Funcionalidades

- Login com autenticação JWT
- Proteção de rotas no front-end com Proxy do Next.js
- Controle de permissões por role (`admin` e `client`)
- Dashboard com dados reais da biblioteca
- Listagem de livros
- Visualização de detalhes de livro
- Listagem, criação, edição e exclusão de categorias
- Listagem de reservas/empréstimos
- Busca de reservas por livro, usuário, e-mail, categoria ou status
- Finalização de devolução de livro
- Geração de PDF com histórico de reservas
- Feedback visual com toast e SweetAlert
- Logout com remoção dos cookies de autenticação

---

## 🖥️ Principais Telas

### Dashboard
Visão geral da biblioteca com totais e gráfico de reservas.

![Dashboard](./docs/screenshots/dashboard.png)

---

### Lista de Livros
Tabela com todos os livros cadastrados, com opção de visualizar detalhes.

![Livros](./docs/screenshots/livros.png)

---

### Reservas
Cards com status das reservas, busca por filtros e geração de PDF.

![Reservas](./docs/screenshots/reservas.png)

---

### Categorias
Gerenciamento de categorias com criação, edição e exclusão.

![Categorias](./docs/screenshots/categorias.png)

## Tecnologias utilizadas

### Front-end

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Axios
- js-cookie
- React Hot Toast
- SweetAlert2
- Recharts
- jsPDF
- jspdf-autotable
- Lucide React

### Back-end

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

---

## Estrutura geral

```txt
projeto/
  api/
    src/
      controllers/
      lib/
      middleware/
      router.ts
      server.ts
    prisma/
      schema.prisma

  frontend/
    app/
      page.tsx
      layout.tsx
      (sistema)/
        layout.tsx
        dashboard/
        livros/
        categorias/
          page.tsx
          create/
          [id]/
            edit/
        reservas/
        unauthorized/
    components/
    lib/
    types/

  SQL/
    script.sql
```

> Ajuste os nomes das pastas `api`, `frontend` e `SQL` caso estejam diferentes no seu projeto.

---

## Configuração do back-end

### 1. Entrar na pasta da API

```bash
cd api
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar o arquivo `.env`

Crie um arquivo `.env` na raiz da API com base no `.env.example`:

```env
DATABASE_URL="mysql://root@127.0.0.1:3307/biblioteca"

DATABASE_HOST="127.0.0.1"
DATABASE_PORT=3307
DATABASE_USER="root"
DATABASE_PASSWORD=""
DATABASE_NAME="biblioteca"

PORT=3333

JWT_SECRET="troque_essa_chave"
```

Ajuste usuário, senha, porta e nome do banco conforme seu ambiente local.

### 4. Importar o banco de dados

O projeto possui um script SQL comentado em:

```txt
SQL/script.sql
```

Esse arquivo cria as tabelas principais e insere dados iniciais para teste.

Usuários de teste:

| Role | Email | Senha |
|---|---|---|
| Admin | `admin@email.com` | `123456` |
| Client | `client@email.com` | `123456` |

### 5. Rodar Prisma

```bash
npx prisma generate
```

Se estiver usando migrations:

```bash
npx prisma migrate dev
```

Se estiver sincronizando com um banco já existente:

```bash
npx prisma db pull
```

### 6. Iniciar API

```bash
npm run dev
```

A API ficará disponível em:

```txt
http://localhost:3333
```

---

## Configuração do front-end

### 1. Entrar na pasta do front

```bash
cd frontend
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar `.env.local`

Crie o arquivo `.env.local` com base no `.env.local.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3333
```

### 4. Iniciar o front

```bash
npm run dev
```

A aplicação ficará disponível em:

```txt
http://localhost:3000
```

---

## Autenticação

O login é feito pela rota:

```http
POST /login
```

Body:

```json
{
  "email": "admin@email.com",
  "password": "123456"
}
```

A API retorna um token JWT e os dados do usuário.

O front salva no cookie:

```txt
token
userRole
userName
```

O Axios envia automaticamente o token nas requisições protegidas:

```txt
Authorization: Bearer TOKEN
```

---

## Regras de negócio

- Apenas usuários autenticados acessam rotas protegidas.
- Usuários `admin` podem gerenciar usuários, categorias, livros e empréstimos.
- Usuários `client` podem consultar livros e solicitar empréstimos.
- Cada usuário pode ter no máximo 3 empréstimos ativos.
- Cada livro possui uma quantidade de exemplares definida pelo campo `copies`.
- Um livro só pode ser emprestado enquanto a quantidade de empréstimos ativos for menor que `copies`.
- A data final do empréstimo é calculada automaticamente com prazo de 7 dias.
- Ao devolver um livro, o empréstimo é finalizado e recebe `returnedAt`.
- O PDF de reservas é gerado com base nas reservas filtradas na tela.
- Categorias que possuem livros vinculados não podem ser excluídas, pois existe uma restrição de chave estrangeira preservando a integridade dos dados.

---

## Rotas principais da API

### Auth

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/login` | Público | Realiza login e retorna token JWT |

### Users

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/users` | Admin | Lista usuários |
| GET | `/users/:id` | Admin | Busca usuário por ID |
| POST | `/users` | Admin | Cria usuário |
| PUT | `/users/:id` | Admin | Atualiza usuário |
| DELETE | `/users/:id` | Admin | Remove usuário |

### Categories

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/categories` | Admin | Lista categorias |
| GET | `/categories/:id` | Admin | Busca categoria por ID |
| POST | `/categories` | Admin | Cria categoria |
| PUT | `/categories/:id` | Admin | Atualiza categoria |
| DELETE | `/categories/:id` | Admin | Remove categoria |

### Books

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/books` | Admin/Client | Lista livros |
| GET | `/books/:id` | Admin/Client | Busca livro por ID |
| POST | `/books` | Admin | Cria livro |
| PUT | `/books/:id` | Admin | Atualiza livro |
| DELETE | `/books/:id` | Admin | Remove livro |

### Loans

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/loans` | Admin | Lista empréstimos |
| GET | `/loans/:id` | Admin | Busca empréstimo por ID |
| POST | `/loans` | Admin/Client | Cria empréstimo |
| PUT | `/loans/:id/return` | Admin | Finaliza devolução |
| DELETE | `/loans/:id` | Admin | Remove empréstimo |

---

## Exemplos de requisições

### Criar categoria

```http
POST /categories
```

```json
{
  "name": "Tecnologia"
}
```

### Editar categoria

```http
PUT /categories/:id
```

```json
{
  "name": "Literatura"
}
```

### Criar livro

```http
POST /books
```

```json
{
  "title": "Clean Code",
  "description": "Livro sobre boas práticas de programação",
  "author": "Robert C. Martin",
  "categoryId": "uuid-da-categoria",
  "copies": 3,
  "price": 89.9
}
```

### Criar empréstimo

```http
POST /loans
```

```json
{
  "bookId": "uuid-do-livro"
}
```

### Finalizar devolução

```http
PUT /loans/:id/return
```

---

## Telas do front-end

### Login

Tela inicial do sistema. Realiza login usando a API e salva o token JWT em cookie.

### Dashboard

Mostra dados reais do sistema:

- total de livros
- total de categorias
- total de reservas
- reservas ativas
- reservas finalizadas
- gráfico de reservas ativas x finalizadas

### Livros

Lista os livros cadastrados na API.

### Detalhes do livro

Mostra informações completas de um livro selecionado.

### Categorias

Tela administrativa para gerenciamento das categorias dos livros.

Funcionalidades:

- listagem de categorias
- busca por nome ou ID
- criação de categoria em rota própria
- edição de categoria em rota própria
- exclusão com confirmação usando SweetAlert
- feedback com toast
- categorias com livros vinculados não podem ser excluídas

Rotas do front:

```txt
/categorias
/categorias/create
/categorias/:id/edit
```

### Reservas

Lista os empréstimos da biblioteca em cards.

Funcionalidades:

- busca por livro, usuário, e-mail, categoria ou status
- status Ativo/Finalizado
- botão de finalizar devolução
- confirmação com SweetAlert
- feedback com toast
- geração de PDF com histórico de reservas

### Unauthorized

Tela exibida quando o usuário tenta acessar uma rota sem permissão. Possui opção simples de voltar para uma área permitida.

---

## Observações

- O arquivo `.env` da API não deve ser enviado ao GitHub.
- O arquivo `.env.local` do front também não deve ser enviado ao GitHub.
- Os arquivos `.env.example` e `.env.local.example` podem ser enviados como modelo.
- O banco precisa estar rodando antes de iniciar a API.
- A API roda por padrão em `localhost:3333`.
- O front roda por padrão em `localhost:3000`.
- O sistema usa JWT para autenticação.
- As senhas são armazenadas com hash usando bcryptjs.
- As validações do back-end são feitas com Zod.
- O front usa Axios com interceptor para enviar o token automaticamente.
- O controle visual de links por role é feito na sidebar, mas a proteção real também depende do proxy e das permissões do back-end.
- O arquivo `SQL/script.sql` foi usado para criar e popular um banco inicial de testes.

---

## Autor

Desenvolvido por Giordano Soares.
