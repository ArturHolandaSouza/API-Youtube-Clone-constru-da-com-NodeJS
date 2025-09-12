import { Router } from "express"; // Necessário para linkar as rotas ao arquivo principal
import { VideoRepository } from "../modules/videos/repositories/Videos.Repository";
import { login } from "../middleware/login";

const videosRoutes = Router();
const videoRepository = new VideoRepository

videosRoutes.post('/create-video', login, async (request,response) =>{ // Rota de criação de vídeo com middleware login para verificar se o usuário está logado (Podem ser inseridos vários middlewares numa rota)
    videoRepository.create(request,response);
});

videosRoutes.get('/get-videos', login, async (request,response) =>{ // Rota get para acessar vídeos do usuário com middleware login para verificar se o usuário está logado (Podem ser inseridos vários middlewares numa rota)
    videoRepository.getVideos(request,response);
});

videosRoutes.get('/search-videos', async (request,response) =>{ // Rota get para acessar vídeos por string aproximada
    videoRepository.searchVideos(request,response);
});

export { videosRoutes };