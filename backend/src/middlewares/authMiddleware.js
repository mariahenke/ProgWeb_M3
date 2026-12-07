//Verifica se o usuário esta autenticado antes de permitir que ele acesse determinadas rotas do sistema

import jwt from 'jsonwebtoken'; //lib que valida os tokens

export function autenticar(req, res, next) { //exporta o middleware do express de reqiosao, resposta e passa a vez pro proximo middleware ou controller
  const authHeader = req.headers.authorization; //pega o valor do header authorization dentro de req.headers e guarda em authHeader

  if (!authHeader) { //se a variavel estiver vazia ela bloqueia a reuqisição
    return res.status(401).json({ mensagem: 'Token não fornecido.' }); //401 é erro de autenticação
  }

  const partes = authHeader.split(' '); // divide o texto quando tem espaço. ele tranforma em um array. para separar o bearer do token
  if (partes.length !== 2 || partes[0] !== 'Bearer') { //se a quantidade de partes é diferente de 2 ou se o primeiro elemento é diferente de bearer está erradp
    return res.status(401).json({ mensagem: 'Formato de token inválido. Use: Bearer <token>' }); // erro de autenticação
  }

  const token = partes[1]; //pega a parte do token

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET); //payload recebe o resultado da verificação, os dados do token  
    req.usuario = payload; // guarda as info do usuário dentro da requisição
    return next(); // permite que a requisição continue
  } catch (err) { // se der algum erro
    return res.status(401).json({ mensagem: 'Token inválido ou expirado.' }); // erro de autenticação
  }
}

export function autorizarPapel(...papeisPermitidos) { //recebe os papeis que podem acessar determinada rota
  return (req, res, next) => {
    if (!req.usuario || !papeisPermitidos.includes(req.usuario.papel)) { //se não existe usuário identificado ou o papel do usuário nao esta entre os permitidos
      return res.status(403).json({ mensagem: 'Acesso negado para o seu perfil.' }); // erro de autorização
    }
    return next();
  };
}