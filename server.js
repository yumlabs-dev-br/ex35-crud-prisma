const express = require('express');
const { PrismaClient } = require('@prisma/client');
const app = express();
const prisma = new PrismaClient();
app.use(express.json());

// TODO: CRUD completo usando Prisma:
// POST   /produtos                → 201 + produto
// GET    /produtos                → 200 + array
// GET    /produtos/:id            → 200 + produto ou 404
// PUT    /produtos/:id            → 200 + produto atualizado ou 404
// DELETE /produtos/:id            → 204 ou 404

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
