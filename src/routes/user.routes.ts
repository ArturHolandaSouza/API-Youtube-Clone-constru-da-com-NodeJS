import { Router } from "express"; // Necessário para linkar as rotas ao arquivo principal
import { UserRepository } from "../modules/user/repositories/UserRepository";
import { login } from "../middleware/login";

const userRoutes = Router();
const userRepository = new UserRepository();

userRoutes.post('/sign-up', async (request,response) =>{ // Rota de cadastro (request é o que o client enviou e response é o que será enviado de volta)
    userRepository.create(request,response);
});

userRoutes.post('/sign-in', async (request,response) =>{
    userRepository.login(request,response);
});

userRoutes.get('/get-user', login , async (request,response) =>{
    userRepository.getUser(request,response);
});

export { userRoutes };