
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Salva o token e os dados do usuário
export function salvarSessao(token, usuario) {
  localStorage.setItem('token', token);
  localStorage.setItem('usuario', JSON.stringify(usuario));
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
    return JSON.parse(usuario);
  } catch {
    encerrarSessao();
    return null;
  }
}

// Encerra a sessão
export function encerrarSessao() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
}

// Realiza requisições para o backend
export async function requisicao(url, opcoes = {}) {
  const token = obterToken();

  const resposta = await fetch(`${API_URL}${url}`, {
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      ...opcoes.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  });

  const dados = await resposta.json().catch(() => ({}));

  // Token ausente, inválido ou expirado
  if (resposta.status === 401) {
    encerrarSessao();

    if (window.location.pathname !== '/login') {
      window.location.href = '/login';
    }

    throw new Error('Sua sessão expirou. Faça login novamente.');
  }

  if (!resposta.ok) {
    throw new Error(
      dados.mensagem || 'Não foi possível realizar a requisição.'
    );
  }

  return dados;
}
