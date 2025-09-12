"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = void 0;
// middleware para verificação do token de autenticação e verificação se o usuário está logado ou não (Será chamado na rota)
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const login = (req, res, next) => {
    try {
        const decode = jsonwebtoken_1.default.verify(req.headers.authorization, process.env.SECRET); // Verifica o token que será passao pelo header param authorization
        req.user = decode; // decode armazena valor do token descriptografado
        next(); // Serve para dar continuidade no fluxo de código caso dê certo o processo try do middleware
    }
    catch (error) {
        res.status(401).json({ message: 'Não autorizado' });
    }
};
exports.login = login;
