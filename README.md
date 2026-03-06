# Order API

API REST para gerenciamento de pedidos desenvolvida em **Node.js**, utilizando **Express**, **PostgreSQL**, **JWT Authentication** e **Swagger** para documentação.

## Tecnologias utilizadas

* Node.js
* Express
* PostgreSQL
* JWT (JSON Web Token)
* Swagger (Documentação da API)
* Cors

---

# Instalação

Clone o repositório:

```
git clone https://github.com/gui-nazario/order-api.git
```

Entre na pasta do projeto:

```
cd order-api
```

Instale as dependências:

```
npm install
```

---

# Executar a aplicação

```
node server.js
```

Servidor rodará em:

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

### Login

Endpoint:

```
POST /login
```

Body:

```
{
  "user": "admin",
  "password": "1234"
}
```

Resposta:

```
{
  "message": "Autenticado com sucesso",
  "token": "JWT_TOKEN"
}
```

Utilize o token no header:

```
Authorization: Bearer TOKEN
```

---

# Endpoints disponíveis

### Criar pedido

```
POST /order
```

### Listar pedidos

```
GET /order/list
```

### Buscar pedido por ID

```
GET /order/:id
```

### Atualizar pedido

```
PUT /order/:id
```

### Deletar pedido

```
DELETE /order/:id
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
│   └── connection.js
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

Guilherme Nazario
