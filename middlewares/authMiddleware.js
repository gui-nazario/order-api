const jwt = require('jsonwebtoken');

const SECRET = "minha_chave_super_secreta";

// Middleware que valida o token JWT antes de permitir acesso aos endpoints protegidos
function authenticateToken(req, res, next) {

    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({ message: "Token não fornecido" });
    }

    const token = authHeader.split(' ')[1];

    jwt.verify(token, SECRET, (err, user) => {

        if (err) {
            return res.status(403).json({ message: "Token inválido" });
        }

        req.user = user;

        next();
    });
}

module.exports = authenticateToken;