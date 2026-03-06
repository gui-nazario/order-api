const pool = require('../database/connection');

// Criar pedido
exports.createOrder = async (req, res) => {

    try {

        const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

        const orderId = numeroPedido;
        const value = valorTotal;
        const creationDate = new Date(dataCriacao);

        await pool.query(
            'INSERT INTO orders(orderId, value, creationDate) VALUES($1,$2,$3)',
            [orderId, value, creationDate]
        );

        for (const item of items) {

            const productId = parseInt(item.idItem);
            const quantity = item.quantidadeItem;
            const price = item.valorItem;

            await pool.query(
                'INSERT INTO items(orderId, productId, quantity, price) VALUES($1,$2,$3,$4)',
                [orderId, productId, quantity, price]
            );
        }

        res.status(201).json({ message: "Pedido criado com sucesso" });

    } catch (error) {

        console.error(error);
        res.status(500).json({ error: "Erro ao criar pedido" });

    }

};


// Listar pedidos
exports.getAllOrders = async (req, res) => {

    try {

        const result = await pool.query(
            'SELECT * FROM orders'
        );

        res.json(result.rows);

    } catch (error) {

        res.status(500).json({ error: "Erro ao listar pedidos" });

    }

};


// Buscar pedido por id
exports.getOrderById = async (req, res) => {

    try {

        const { id } = req.params;

        const order = await pool.query(
            'SELECT * FROM orders WHERE orderId = $1',
            [id]
        );

        const items = await pool.query(
            'SELECT productId, quantity, price FROM items WHERE orderId = $1',
            [id]
        );

        if (order.rows.length === 0) {
            return res.status(404).json({ message: "Pedido não encontrado" });
        }

        res.json({
            orderId: order.rows[0].orderid,
            value: order.rows[0].value,
            creationDate: order.rows[0].creationdate,
            items: items.rows
        });

    } catch (error) {

        res.status(500).json({ error: "Erro ao buscar pedido" });

    }

};


// Atualizar pedido
exports.updateOrder = async (req, res) => {

    try {

        const { id } = req.params;
        const { valorTotal, dataCriacao } = req.body;

        const result = await pool.query(
            'UPDATE orders SET value = $1, creationDate = $2 WHERE orderId = $3 RETURNING *',
            [valorTotal, new Date(dataCriacao), id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Pedido não encontrado" });
        }

        res.json({
            message: "Pedido atualizado com sucesso",
            order: result.rows[0]
        });

    } catch (error) {

        res.status(500).json({ error: "Erro ao atualizar pedido" });

    }

};


// Deletar pedido
exports.deleteOrder = async (req, res) => {

    try {

        const { id } = req.params;

        // remover itens primeiro (foreign key)
        await pool.query(
            'DELETE FROM items WHERE orderId = $1',
            [id]
        );

        const result = await pool.query(
            'DELETE FROM orders WHERE orderId = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Pedido não encontrado" });
        }

        res.json({
            message: "Pedido deletado com sucesso",
            order: result.rows[0]
        });

    } catch (error) {

        res.status(500).json({ error: "Erro ao deletar pedido" });

    }

};