//controla as rotas e decide quais páginas cada usuário pode acessar
import { createRouter, createWebHistory } from 'vue-router';

import LoginView from '../views/LoginView.vue';
import VendasListView from '../views/VendasListView.vue';
import VendaDetalheView from '../views/VendaDetalheView.vue';

import { obterToken, obterUsuario } from '../services/api.js'; //recupera o token e os dados do usuario que estão salvos no navegador

const routes = [
  {
    path: '/login',
    component: LoginView
  },
  {
    path: '/vendas',
    component: VendasListView,
    meta: { requerAutenticacao: true } //indica que precisa de autenticaçãp
  },
  {
    path: '/vendas/:id',
    component: VendaDetalheView,
    meta: {
      requerAutenticacao: true,
      papeis: ['admin']
    }
  },
  {
    path: '/',
    redirect: '/vendas' //quando acessa a pag inicial é redirecionado para /vendas
  },

  {
  path: '/:pathMatch(.*)*', //caminho coringa não cadastrado
  redirect: '/login'
}
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => { //antes do usuario tentar acessar verifica o token e os dados do usuario
  const token = obterToken();
  const usuario = obterUsuario();

  if (to.meta.requerAutenticacao && (!token || !usuario)) { //se alguem tenta acessar vendas sem estar logado é mandado para /login
    return '/login';
  }

  if (to.path === '/login' && token && usuario) { //oposto, se ele ja tiver logado e tentar acessar login vai pra /vendas
    return '/vendas';
  }

  if (
    to.meta.papeis && //verifica restrição de papeis
    !to.meta.papeis.includes(usuario?.papel) //checa se a rota noa inlcui o papel do usuário
  ) {
    return '/vendas'; //se ele nao tem esse papel volta pra /vendas
  }

  return true; //se nada bloquear permite navegação
});

export default router;
