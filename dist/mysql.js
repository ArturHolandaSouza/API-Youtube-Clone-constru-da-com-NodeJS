"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
const promise_1 = __importDefault(require("mysql2/promise")); // Precisa instalar mysql e pacote de tipagem @types/mysql -D
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const pool = promise_1.default.createPool({
    user: process.env.USER_DATABASE, // Qual usuário agente vai utilizar para se conectar ao banco?
    password: process.env.PASSWORD_DATABASE, // Qual a senha do banco de dados?
    database: process.env.DATABASE, // A qual o banco que você quer se conectar?
    host: process.env.HOST_DATABASE, // Qual o host ou endereço IP? (localhost é a mesma coisa que 127.0.0.1)
    port: Number(process.env.PORT_DATABASE) // Qual a porta?
}); // Fazemos assim agora mas o correto é estes valores estarem inseridos em variáveis de ambiente
exports.pool = pool;
