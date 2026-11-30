export default function errorMiddleware(err, req, res, next) {
  console.error('Erro no servidor:', err);

  return res.status(500).json({
    mensagem: 'Ocorreu um erro interno no servidor.'
  });
}
