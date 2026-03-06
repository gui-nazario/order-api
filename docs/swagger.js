const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

function setupSwagger(app) {

    const swaggerOptions = {
        definition: {
            openapi: "3.0.0",
            info: {
                title: "Order API",
                version: "1.0.0",
                description: "API para gerenciamento de pedidos"
            },
            servers: [
                {
                    url: "http://localhost:3000"
                }
            ]
        },
        apis: ["./routes/*.js", "./controllers/*.js"]
    };

    const swaggerSpec = swaggerJsdoc(swaggerOptions);

    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = setupSwagger;