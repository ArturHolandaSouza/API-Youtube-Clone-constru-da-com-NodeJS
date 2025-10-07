import { pool } from "../../../mysql"; // Temos que importar a nossa pool de conexões criada
import { v4 as uuidv4 } from "uuid"; // Importamos biblioteca que permitirá criar um user_id único para cada request/ O 'as uuidv4' serve para facilitar a identificação da biblioteca pelo programador
import { Request, Response } from "express";

class VideoRepository { // A classe é uma factory function que cria um objeto com métdodos e propriedades
    async create(request: Request,response: Response) { // Método da classe UserRepository que será chamado para criar usuário
        const { title, description, user_id, video_link, image_link } = request.body; // Faz-se uma desestruturação para receber body params da request
        
        try {

            const views = Number((Math.random()*1000).toFixed());
            const createdAt = new Date();
            const [result] = await pool.query(
                'INSERT INTO videos (video_id, user_id, title, description, video_link, image_link, views, created_at) VALUES (?,?,?,?,?,?,?,?)', // O primeiro parâmetro será a nossa query propriamente dita
                [uuidv4(), user_id, title, description, video_link, image_link, views, createdAt] // O segundo parâmetro será uma array de valores passados para essa query, que vêm da desestruturação do request.body
            );

            
            response.json({message: "Vídeo  criado com sucesso!"}); // Mensagem de sucesso
            console.log(`Vídeo: ${title} criado com sucesso`)
        } catch (error) {
            console.error("Erro no Banco", error);
            response.status(500).json({error: "Erro ao salvar no Banco", message: error})
        }
    }

    async getVideos(request: Request,response: Response) { // Método da classe VideoRepository que será chamado para acessar os vídeos de um usuário pelo user_id
        const { user_id } = request.query; // Faz-se uma desestruturação para receber body params da request
        
        try {
            const [result] = await pool.query(
                'SELECT * FROM videos WHERE user_id = ?', // O primeiro parâmetro será a nossa query propriamente dita
                [ user_id ] // O segundo parâmetro será uma array de valores passados para essa query, que vêm da desestruturação do request.body
            );
            
            response.json({message: "Vídeos retornados com sucesso!", video: result}); // Mensagem de sucesso
        } catch (error) {
            console.error("Erro ao acessar vídeo no Banco", error);
            response.status(500).json({error: "Erro ao acessar vídeo no Banco", message: error})
        }
    }

    async searchVideos(request: Request,response: Response) { // Método da classe VideoRepository que será usado para pesquisa de vídep
        const { search } = request.query; // Faz-se uma desestruturação para receber body params da request
        
        try {
            const [result] = await pool.query(
                'SELECT * FROM videos WHERE title LIKE ?', // O primeiro parâmetro será a nossa query propriamente dita
                [ `%${search}%` ] // O segundo parâmetro será uma array de valores passados para essa query, que vêm da desestruturação do request.body
            );
            
            response.json({message: "Vídeos retornados com sucesso!", video: result}); // Mensagem de sucesso
        } catch (error) {
            console.error("Erro ao acessar vídeo no Banco", error);
            response.status(500).json({error: "Erro ao acessar vídeo no Banco", message: error})
        }
    }
}

export { VideoRepository } // Exporta classe criada