"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VideoRepository = void 0;
const mysql_1 = require("../../../mysql"); // Temos que importar a nossa pool de conexões criada
const uuid_1 = require("uuid"); // Importamos biblioteca que permitirá criar um user_id único para cada request/ O 'as uuidv4' serve para facilitar a identificação da biblioteca pelo programador
class VideoRepository {
    async create(request, response) {
        const { title, description, user_id } = request.body; // Faz-se uma desestruturação para receber body params da request
        try {
            const [result] = await mysql_1.pool.query('INSERT INTO videos (video_id, user_id, title, description) VALUES (?,?,?,?)', // O primeiro parâmetro será a nossa query propriamente dita
            [(0, uuid_1.v4)(), user_id, title, description] // O segundo parâmetro será uma array de valores passados para essa query, que vêm da desestruturação do request.body
            );
            response.json({ message: "Vídeo criado com sucesso!" }); // Mensagem de sucesso
        }
        catch (error) {
            console.error("Erro no Banco", error);
            response.status(500).json({ error: "Erro ao salvar no Banco", message: error });
        }
    }
    async getVideos(request, response) {
        const { user_id } = request.query; // Faz-se uma desestruturação para receber body params da request
        try {
            const [result] = await mysql_1.pool.query('SELECT * FROM videos WHERE user_id = ?', // O primeiro parâmetro será a nossa query propriamente dita
            [user_id] // O segundo parâmetro será uma array de valores passados para essa query, que vêm da desestruturação do request.body
            );
            response.json({ message: "Vídeos retornados com sucesso!", video: result }); // Mensagem de sucesso
        }
        catch (error) {
            console.error("Erro ao acessar vídeo no Banco", error);
            response.status(500).json({ error: "Erro ao acessar vídeo no Banco", message: error });
        }
    }
    async searchVideos(request, response) {
        const { search } = request.query; // Faz-se uma desestruturação para receber body params da request
        try {
            const [result] = await mysql_1.pool.query('SELECT * FROM videos WHERE title LIKE ?', // O primeiro parâmetro será a nossa query propriamente dita
            [`%${search}%`] // O segundo parâmetro será uma array de valores passados para essa query, que vêm da desestruturação do request.body
            );
            response.json({ message: "Vídeos retornados com sucesso!", video: result }); // Mensagem de sucesso
        }
        catch (error) {
            console.error("Erro ao acessar vídeo no Banco", error);
            response.status(500).json({ error: "Erro ao acessar vídeo no Banco", message: error });
        }
    }
}
exports.VideoRepository = VideoRepository;
