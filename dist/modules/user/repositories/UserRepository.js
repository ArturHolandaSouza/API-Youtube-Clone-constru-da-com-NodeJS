"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const mysql_1 = require("../../../mysql"); // Temos que importar a nossa pool de conexões criada
const uuid_1 = require("uuid"); // Importamos biblioteca que permitirá criar um user_id único para cada request/ O 'as uuidv4' serve para facilitar a identificação da biblioteca pelo programador
const bcrypt_1 = require("bcrypt"); // Biblioteca que será usada para encriptar e decriptar a senha fornecida no request
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken")); // Biblioteca que cria token para autenticação
class UserRepository {
    async create(request, response) {
        const { name, email, password } = request.body; // Faz-se uma desestruturação para receber body params da request
        try {
            const hashedPasword = await (0, bcrypt_1.hash)(password, 10); // Encripta a senha
            const [result] = await mysql_1.pool.query('INSERT INTO users (user_id, name, email, password) VALUES (?,?,?,?)', // O primeiro parâmetro será a nossa query propriamente dita
            [(0, uuid_1.v4)(), name, email, hashedPasword] // O segundo parâmetro será uma array de valores passados para essa query, que vêm da desestruturação do request.body
            );
            response.json({ message: "Usuário criado com sucesso!" }); // Mensagem de sucesso
        }
        catch (error) {
            console.error("Erro no Banco", error);
            response.status(500).json({ error: "Erro ao salvar no Banco", message: error });
        }
    }
    async login(request, response) {
        const { email, password } = request.body;
        try {
            const [results] = await mysql_1.pool.query('SELECT * FROM users WHERE email = ?', // Query para verificar se o email fornecido existe no banco de dados
            [email]);
            if (results) {
                (0, bcrypt_1.compare)(password, results[0].password, (err, result) => {
                    if (err) {
                        console.error("Erro na sua autenticação", err);
                        response.status(400).json({ error: "Erro na sua autenticação", message: err });
                    }
                    if (result) { // Retorna um JWT - JSON Web Token que permite ao usuário fazer operações que requerem estar logado por um tempo de expiração (1h, 1d, ...)
                        const token = jsonwebtoken_1.default.sign({
                            id: results[0].user_id, // Define para autenticação um id como o user_id fornecido pela query
                            email: results[0].email // Define para autenticação um email como o email fornecido pela query
                        }, process.env.SECRET, { expiresIn: "1d" }); // Este parâmetro é o segredo, que deve ser definido como variável de ambiente acessada pelo process.env.SECRET
                        response.status(200).json({ token: token, message: "Autenticado com sucesso" });
                    }
                });
            }
        }
        catch (error) {
            console.error("Erro na sua autenticação", error);
            response.status(400).json({ error: "Erro na sua autenticação", message: error });
        }
    }
}
exports.UserRepository = UserRepository;
