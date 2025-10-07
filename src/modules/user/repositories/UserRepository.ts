import { pool } from "../../../mysql"; // Temos que importar a nossa pool de conexões criada
import { v4 as uuidv4 } from "uuid"; // Importamos biblioteca que permitirá criar um user_id único para cada request/ O 'as uuidv4' serve para facilitar a identificação da biblioteca pelo programador
import { hash, compare } from "bcrypt"; // Biblioteca que será usada para encriptar e decriptar a senha fornecida no request
import jwt, { verify } from "jsonwebtoken"; // Biblioteca que cria token para autenticação
import { Request, Response } from "express";
import { RowDataPacket } from "mysql2";
class UserRepository { // A classe é uma factory function que cria um objeto com métdodos e propriedades
    async create(request: Request,response: Response) { // Método da classe UserRepository que será chamado para criar usuário
        const {name, email, password} = request.body; // Faz-se uma desestruturação para receber body params da request
        
        try {
            const hashedPasword = await hash(password, 10); // Encripta a senha
            const [result] = await pool.query(
                'INSERT INTO users (user_id, name, email, password) VALUES (?,?,?,?)', // O primeiro parâmetro será a nossa query propriamente dita
                [uuidv4(), name, email, hashedPasword] // O segundo parâmetro será uma array de valores passados para essa query, que vêm da desestruturação do request.body
            );
            
            response.json({message: "Usuário criado com sucesso!"}); // Mensagem de sucesso
        } catch (error) {
            console.error("Erro no Banco", error);
            response.status(500).json({error: "Erro ao salvar no Banco", message: error})
        }
    }

    async login(request: Request,response: Response) { // Método da classe UserRepository que será chamado para logar um usuário
        const { email, password } = request.body;
        console.log("🔔 /user/sign-in called");
        console.log("BODY RECEBIDO:", request.body);
        try {
            const [results] = await pool.query<RowDataPacket[]>(
                'SELECT * FROM users WHERE email = ?', // Query para verificar se o email fornecido existe no banco de dados
                [email]
            );
            if (results) {
                compare(password, results[0].password, (err, result) => { // Compara senha criptografada com senha fornecida pelo request
                    if (err) {
                        console.error("Erro na sua autenticação", err);
                        response.status(400).json({error: "Erro na sua autenticação", message: err})
                    }
        
                    if(result) { // Retorna um JWT - JSON Web Token que permite ao usuário fazer operações que requerem estar logado por um tempo de expiração (1h, 1d, ...)
                        const token = jwt.sign({
                            id: results[0].user_id, // Define para autenticação um id como o user_id fornecido pela query
                            email: results[0].email// Define para autenticação um email como o email fornecido pela query
                        }, process.env.SECRET as string, {expiresIn: "1d"}) // Este parâmetro é o segredo, que deve ser definido como variável de ambiente acessada pelo process.env.SECRET
                        response.status(200).json({token: token, message: "Autenticado com sucesso"});
                    }
                })
            }
        } catch (error) {
            console.error("Erro na sua autenticação", error);
            response.status(400).json({error: "Erro na sua autenticação", message: error})
        }
    }

    async getUser(request: Request,response: Response) { // Rota para requisitar todos os dados de um usuário
        const decode: any = verify(request.headers.authorization, process.env.SECRET as string);
        if(decode.email) {
            try {
                const [results] = await pool.query<RowDataPacket[]>(
                    'SELECT * FROM users WHERE email = ?',
                    [decode.email]
                );
                return response.status(201).send({
                    nome: results[0].name,
                    email: results[0].email,
                    id: results[0].user_id
                })

            } catch(error) {
                return response.status(400).send({
                    error: error,
                    response: null
                })
            }
        }
    }
}

export { UserRepository } // Exporta classe criada