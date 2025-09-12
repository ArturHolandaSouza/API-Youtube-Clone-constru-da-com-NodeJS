"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
//const express = require('express'); // Importar o express puxando a dependência pelo require
const express_1 = __importDefault(require("express")); // Tem a ver com a diferença entre ESM e CommonJS
const user_routes_1 = require("./routes/user.routes");
const videos_routes_1 = require("./routes/videos.routes");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
console.log(process.env.SECRET);
const app = (0, express_1.default)(); // A partir do app cria-se o servidor e as primeiras rotas
app.use(express_1.default.json()); // Middleware que permite utilizar json no servidor
const PORT = 3000; // Estou utilizando a porta 3000 porque estava tendo problema de firewall na porta 4000
app.use('/users', user_routes_1.userRoutes); // Permite tirar as rotas do arquivo server.ts e linka-las para organizar melhor o código
app.use('/videos', videos_routes_1.videosRoutes); // Faz o mesmo para as rotas de vídeos
app.listen(PORT, () => {
    console.log(`Servidor rodando em porta ${PORT}`);
});
