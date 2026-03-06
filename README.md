# Order API

API REST para gerenciamento de pedidos desenvolvida em **Node.js** utilizando **Express**, **PostgreSQL**, **JWT Authentication** e **Swagger** para documentação.

Este projeto foi desenvolvido como parte de um **teste técnico para integração de sistemas**.

---

# Tecnologias utilizadas

* Node.js
* Express
* PostgreSQL
* JWT (JSON Web Token)
* Swagger (Documentação da API)
* Cors

---

# Clonar o projeto

```bash
git clone https://github.com/gui-nazario/order-api.git
```

Entrar na pasta:

```bash
cd order-api
```

---

# Instalar dependências

```bash
npm install
```

---

# Configuração do Banco de Dados

Este projeto utiliza **PostgreSQL**.

### 1️⃣ Criar o banco de dados

No PostgreSQL execute:

```sql
CREATE DATABASE order_api;
```

---

### 2️⃣ Criar as tabelas

Execute o script localizado em:

```
database/schema.sql
```

Conteúdo do script:

```sql
CREATE TABLE orders (
    orderId VARCHAR(50) PRIMARY KEY,
    value NUMERIC,
    creationDate TIMESTAMP
);

CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    orderId VARCHAR(50),
    productId INTEGER,
    quantity INTEGER,
    price NUMERIC,
    FOREIGN KEY (orderId) REFERENCES orders(orderId)
);
```

---

# Executar a aplicação

```bash
node server.js
```

A API será iniciada em:

```
http://localhost:3000
```

---

# Documentação da API

A documentação Swagger pode ser acessada em:

```
http://localhost:3000/api-docs
```

---

# Autenticação

A API utiliza **JWT (JSON Web Token)**.

### Endpoint de login

```
POST /login
```

Body:

```json
{
  "user": "admin",
  "password": "1234"
}
```

Resposta:

```json
{
  "message": "Autenticado com sucesso",
  "token": "JWT_TOKEN"
}
```

Utilize o token no header das requisições:

```
Authorization: Bearer TOKEN
```

---

# Endpoints da API

### Criar pedido

```
POST /order
```

---

### Buscar pedido por ID

```
GET /order/:id
```

Exemplo:

```
GET /order/v10089015vdb-01
```

---

### Listar todos os pedidos

```
GET /order/list
```

---

### Atualizar pedido

```
PUT /order/:id
```

---

### Deletar pedido

```
DELETE /order/:id
```

---

# Exemplo de JSON recebido pela API

```json
{
 "numeroPedido": "v10089015vdb-01",
 "valorTotal": 10000,
 "dataCriacao": "2023-07-19T12:24:11.529Z",
 "items": [
  {
   "idItem": "2434",
   "quantidadeItem": 1,
   "valorItem": 1000
  }
 ]
}
```

---

# Transformação de dados (Mapping)

Os dados recebidos pela API são transformados antes de serem salvos no banco.

Entrada:

```
numeroPedido
valorTotal
dataCriacao
items
```

Formato salvo no banco:

```
orderId
value
creationDate
productId
quantity
price
```

---

# Estrutura do projeto

```
order-api
│
├── controllers
│   └── orderController.js
│
├── routes
│   ├── orderRoutes.js
│   └── authRoutes.js
│
├── middlewares
│   └── authMiddleware.js
│
├── database
│   ├── connection.js
│   └── schema.sql
│
├── docs
│   └── swagger.js
│
├── server.js
├── package.json
└── .gitignore
```

---

# Autor

**Guilherme Nazario**

Projeto desenvolvido para teste técnico.
