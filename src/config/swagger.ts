// @ts-ignore: missing type declarations for 'swagger-jsdoc'
import swaggerJsdoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "E-commerce Data Integration API",
      version: "1.0.0",
      description:
        "API for importing customer & order CSV data and retrieving aggregated results.",
    },
    servers: [
      {
        url: "http://localhost:3000/api",
      },
    ],
  },
  apis: ["./src/routes/*.ts"],
});
