//configuração do projeto
import express from 'express'; //para conseguir receber e responder as req
import cors from 'cors';

import authRoutes from './routes/authRoutes.js'; // authRoutes tem a rota de login
import vendasRoutes from './routes/vendasRoutes.js'; //vendasRoutes tem as rotas de vendas
import errorMiddleware from './middlewares/errorMiddleware.js'; // errorMiddleware responsavel pelo tratamente de erros

const app = express(); //criando a aplicação express

// Permite que o frontend acesse o backend
app.use(cors({
  origin: process.env.FRONTEND_URL //procura o endereço do front no .env
}));

// Permite receber dados em JSON
app.use(express.json());

// Rotas de autenticação
app.use('/api/auth', authRoutes);

// Rotas de vendas
app.use('/api/vendas', vendasRoutes);

//tratamente de rota nao existente
app.use((req, res) => { //recebe os parametros de requisição e a resposta que vai dar ao servidor
  return res.status(404).json({ // not found
    mensagem: 'Rota não encontrada.'
  });
});

// Middleware para tratamento de erros
app.use(errorMiddleware);

export default app;
