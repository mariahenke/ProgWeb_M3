//armazena os dados da sessão e realiza as requisições para o backend

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'; // 

// Salva o token e os dados do usuário
export function salvarSessao(token, usuario) {
  localStorage.setItem('token', token); //localStorage - armazena no navegador
  localStorage.setItem('usuario', JSON.stringify(usuario)); //transforma o objeto usuário em json pra armazenar no navegador
}

// Recupera o token
export function obterToken() {
  return localStorage.getItem('token');
}

// Recupera os dados do usuário
export function obterUsuario() {
  const usuario = localStorage.getItem('usuario');

  if (!usuario) return null;

  try {
    return JSON.parse(usuario); //converte o json em objeto
  } catch { //se tiver formato invalido 
    encerrarSessao(); //limpa os dados
    return null;
  }
}

// Apaga os dados da sessão
export function encerrarSessao() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
}

// Realiza requisições para o backend
export async function requisicao(url, opcoes = {}) { //recebe o caminho da API e as configurações da requisição
  const token = obterToken(); //recupera o token

  const resposta = await fetch(`${API_URL}${url}`, {
    ...opcoes, // precisamos de POST ou GET etc 
    headers: {
      'Content-Type': 'application/json', //informa ao back que estamos enviando dados json
      ...opcoes.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {})  //Se existe token adiciona o cabeçalho authorization se nao vazio
    }
  });

  const dados = await resposta.json().catch(() => ({})); //aqui ele le a mensagem json e tranforma em um objeto para os tratamentos  

  // Token ausente, inválido ou expirado
  // No /auth/login o 401 significa senha errada (não sessão expirada), então ele cai no if de baixo e mostra a mensagem do back
  if (resposta.status === 401 && url !== '/auth/login') { //Unauthorized
    encerrarSessao(); //apaga os dados do navegador

    if (window.location.pathname !== '/login') { //pega o caminho atual da pagina se for diferente de login redireciona pra ela
      window.location.href = '/login';
    }

    throw new Error('Sua sessão expirou. Faça login novamente.'); //lança um erro
  }

  if (!resposta.ok) {
    throw new Error(
      dados.mensagem || 'Não foi possível realizar a requisição.'
    );
  }

  return dados; //se deu tudo certo retorna os dados para utilizar as telas
}
