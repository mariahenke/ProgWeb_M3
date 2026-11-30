//rotas de autenticação

import { Router } from 'express'; //para criar as rotas
import { login } from '../controllers/authController.js'; //funcao login do controller de autenticação

const router = Router(); //registra as rotas do arquivo

router.post('/login', login); //recebe requisição post pq envia os dados pro servidor. caminho da rota e a função de verificação

export default router; 