//const express = require('express'); // Importar o express puxando a dependência pelo require
import express from "express"; // Tem a ver com a diferença entre ESM e CommonJS
import { userRoutes } from "./routes/user.routes";
import { videosRoutes } from "./routes/videos.routes";
import { config } from "dotenv";

config();
console.log(process.env.SECRET);
const app = express(); // A partir do app cria-se o servidor e as primeiras rotas

app.use(express.json()); // Middleware que permite utilizar json no servidor
const PORT = 3000;// Estou utilizando a porta 3000 porque estava tendo problema de firewall na porta 4000
app.use('/users', userRoutes); // Permite tirar as rotas do arquivo server.ts e linka-las para organizar melhor o código
app.use('/videos', videosRoutes); // Faz o mesmo para as rotas de vídeos

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em porta ${PORT}`)
});