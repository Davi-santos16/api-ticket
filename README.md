# 🎫 Tickets API

API RESTful para gerenciamento de tickets de suporte técnico, construída com **Node.js puro** — sem frameworks, sem dependências externas.

---

## 📋 Sobre o Projeto

Sistema de abertura e controle de tickets para suporte de equipamentos. Permite criar, listar, atualizar, fechar e remover tickets, com persistência em arquivo JSON local.

---

## 🗂️ Estrutura do Projeto

```
src/
├── controllers/
│   └── tickets/
│       ├── create.js        # Criação de ticket
│       ├── index.js         # Listagem de tickets
│       ├── remove.js        # Remoção de ticket
│       ├── update.js        # Atualização de ticket
│       └── updateStatus.js  # Fechamento de ticket
├── database/
│   ├── bd.json              # Arquivo de persistência (gerado automaticamente)
│   └── database.js          # Classe de acesso ao banco de dados
├── middlewares/
│   ├── jsonHandler.js       # Parsing do body e cabeçalho JSON
│   └── routeHandler.js      # Roteamento das requisições
├── routes/
│   ├── index.js             # Agrega e compila todas as rotas
│   └── tickets.js           # Definição das rotas de tickets
├── utils/
│   ├── extractQueryParams.js  # Extrai query strings da URL
│   └── parseRoutePath.js      # Converte rotas com parâmetros em regex
└── server.js                # Ponto de entrada da aplicação
```

---

## 🚀 Como Executar

**Pré-requisitos:** Node.js v18 ou superior (para suporte a ES Modules e `node:crypto`).

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd <nome-do-projeto>

# Nenhuma dependência para instalar!

# Inicie o servidor
node src/server.js
```

O servidor sobe na porta **3333**.

---

## 🔌 Endpoints

### Criar Ticket

```
POST /tickets
```

**Body:**
```json
{
  "equipment": "Notebook Dell",
  "description": "Tela não liga",
  "user_name": "João Silva"
}
```

**Resposta `201 Created`:**
```json
{
  "id": "uuid-gerado",
  "equipment": "Notebook Dell",
  "description": "Tela não liga",
  "user_name": "João Silva",
  "status": "open",
  "created_at": "2024-01-15T10:00:00.000Z",
  "updated_at": "2024-01-15T10:00:00.000Z"
}
```

---

### Listar Tickets

```
GET /tickets
GET /tickets?status=open
GET /tickets?status=closed
```

Filtra tickets pelo campo `status` via query string.

**Resposta `200 OK`:**
```json
[
  {
    "id": "uuid",
    "equipment": "Notebook Dell",
    "description": "Tela não liga",
    "user_name": "João Silva",
    "status": "open",
    "created_at": "...",
    "updated_at": "..."
  }
]
```

---

### Atualizar Ticket

```
PUT /tickets/:id
```

**Body:**
```json
{
  "equipment": "Notebook Dell Atualizado",
  "descripton": "Tela com defeito na retroiluminação"
}
```

**Resposta `204 No Content`**

---

### Fechar Ticket

```
PATCH /tickets/:id/close
```

Atualiza o status do ticket para `"closed"` e registra a solução.

**Body:**
```json
{
  "solution": "Substituída a placa de vídeo"
}
```

**Resposta `200 OK`**

---

### Remover Ticket

```
DELETE /tickets/:id
```

**Resposta `200 OK`**

---

## 🏗️ Arquitetura

### Fluxo de uma Requisição

```
Cliente
  │
  ▼
server.js          → Cria o servidor HTTP nativo
  │
  ├── jsonHandler  → Lê o body e faz o parse para JSON
  │                  Define o cabeçalho Content-Type: application/json
  │
  └── routeHandler → Encontra a rota correspondente (método + URL)
                     Extrai params e query string
                     Chama o controller correto
```

### Sistema de Roteamento

As rotas são definidas com path strings convencionais (ex: `/tickets/:id`) e compiladas para **expressões regulares** pela função `parseRoutePath`. Isso permite extrair parâmetros dinâmicos (`:id`) e query strings diretamente da URL sem nenhuma biblioteca.

```js
// Entrada
"/tickets/:id"

// Saída (RegExp)
/^\/tickets\/(?<id>[a-z0-9-_]+)(?<query>\?(.*))?$/
```

### Banco de Dados

A classe `Database` simula um banco de dados com persistência em `bd.json`. Suporta as operações:

| Método | Descrição |
|--------|-----------|
| `insert(table, data)` | Insere um registro |
| `select(table, filters)` | Lista registros com filtro opcional |
| `update(table, id, data)` | Atualiza um registro pelo ID |
| `delete(table, id)` | Remove um registro pelo ID |

O arquivo é lido na inicialização e escrito a cada operação de escrita.

---

## 🧩 Middlewares

**`jsonHandler`** — executado antes de toda rota:
- Lê os chunks do stream da requisição
- Faz o `JSON.parse` do body e disponibiliza em `request.body`
- Adiciona `Content-Type: application/json` na resposta

**`routeHandler`** — responsável pelo roteamento:
- Busca a rota pelo método HTTP e teste de regex na URL
- Injeta `request.params` (parâmetros de rota) e `request.query` (query strings)
- Retorna `404` se nenhuma rota for encontrada

---

## 📦 Tecnologias

- **Node.js** (módulos nativos apenas)
  - `node:http` — servidor HTTP
  - `node:fs/promises` — persistência em arquivo
  - `node:crypto` — geração de UUIDs (`randomUUID`)

Nenhuma dependência externa. Sem Express, sem Fastify, sem nada.

---

## 📌 Observações

- O campo `descripton` (sem 'i') no `update` é um typo presente no código original.
- O arquivo `bd.json` é criado automaticamente na primeira execução caso não exista.
- Rotas não encontradas retornam `404` sem corpo.
