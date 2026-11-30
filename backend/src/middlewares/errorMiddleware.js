//captura os erros no servidor e envia uma resposta adequada pro front
export default function errorMiddleware(err, req, res, next) {
  console.error('Erro no servidor:', err);  //aparece no terminal qial erro

  return res.status(500).json({ // 
    mensagem: 'Ocorreu um erro interno no servidor.'
  });
}


