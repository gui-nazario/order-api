const express = require('express');
const cors = require('cors');

const orderRoutes = require('./routes/orderRoutes');
const authRoutes = require('./routes/authRoutes');
const setupSwagger = require('./docs/swagger');

const app = express();

app.use(cors());
app.use(express.json());

app.use(authRoutes);

// rota raiz só para teste
app.get('/', (req, res) => {
    res.send('API de pedidos funcionando 🚀');
});

// registrar rotas da API
app.use(orderRoutes);

// iniciar documentação swagger
setupSwagger(app);

// iniciar servidor
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});