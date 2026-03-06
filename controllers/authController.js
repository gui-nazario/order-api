const jwt = require('jsonwebtoken');

const SECRET = "minha_chave_super_secreta";


/**
 * @swagger
 * /login:
 *   post:
 *     summary: Autenticação do usuário
 *     description: Retorna um token JWT para acessar endpoints protegidos
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: 1234
 *     responses:
 *       200:
 *         description: Autenticado com sucesso
 *       401:
 *         description: Credenciais inválidas
 */

exports.login = (req, res) => {

    const { user, password } = req.body;

    if (user === "admin" && password === "1234") {

        const token = jwt.sign(
            { user: user },
            SECRET,
            { expiresIn: "1h" }
        );

        return res.json({
            message: "Autenticado com sucesso",
            token: token
        });
    }

    res.status(401).json({ message: "Credenciais inválidas" });
};