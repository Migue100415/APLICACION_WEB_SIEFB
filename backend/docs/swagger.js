const swaggerJsDoc = require("swagger-jsdoc");

const options = {

    definition: {

        openapi: "3.0.0",

        info: {

            title: "API Sistema Integral Escuela de Fútbol Base",

            version: "1.0.0",

            description:
                "Documentación de la API REST del (SIEFB) "

        },

        servers: [

            {
                url: "http://localhost:3000",
                description: "Servidor Local"
            }

        ]

    },

    apis: [

        "./docs/*.js"

    ]

};

const swaggerSpec =
    swaggerJsDoc(options);

module.exports = swaggerSpec;