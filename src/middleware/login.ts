// middleware para verificação do token de autenticação e verificação se o usuário está logado ou não (Será chamado na rota)
import jwt from 'jsonwebtoken';

const login = (req: any, res: any, next: any) => {
    try {
        const decode = jwt.verify(req.headers.authorization, process.env.SECRET as string); // Verifica o token que será passao pelo header param authorization
        req.user = decode; // decode armazena valor do token descriptografado
        next(); // Serve para dar continuidade no fluxo de código caso dê certo o processo try do middleware
    } catch(error) {
        res.status(401).json({message: 'Não autorizado'});
    }
}

export { login };