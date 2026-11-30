
import { Router } from 'express';
import {
  listarVendas,
  buscarVendaPorId
} from '../controllers/vendasController.js';  //funçoes do controller

import {
  autenticar,
  autorizarPapel
} from '../middlewares/authMiddleware.js'; //funçoes do middleware

const router = Router();

router.get( //rota para consultar as infos 
  '/',  //caminho principal de vendas
  autenticar, //verifica o token valido
  autorizarPapel('vendedor', 'admin'), // os dois podem acessar mas contem dados diferentes
  listarVendas //funcao que consulta e retorna as vendas
);

router.get(
  '/:id',
  autenticar,
  autorizarPapel('admin'),
  buscarVendaPorId
);

export default router;
