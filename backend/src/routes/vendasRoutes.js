
import { Router } from 'express';
import {
  listarVendas,
  buscarVendaPorId
} from '../controllers/vendasController.js';

import {
  autenticar,
  autorizarPapel
} from '../middlewares/authMiddleware.js';

const router = Router();

router.get(
  '/',
  autenticar,
  autorizarPapel('vendedor', 'admin'),
  listarVendas
);

router.get(
  '/:id',
  autenticar,
  autorizarPapel('admin'),
  buscarVendaPorId
);

export default router;
