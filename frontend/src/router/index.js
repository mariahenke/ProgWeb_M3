
import { createRouter, createWebHistory } from 'vue-router';

import LoginView from '../views/LoginView.vue';
import VendasListView from '../views/VendasListView.vue';
import VendaDetalheView from '../views/VendaDetalheView.vue';

import { obterToken, obterUsuario } from '../services/api.js';

const routes = [
  {
    path: '/login',
    component: LoginView
  },
  {
    path: '/vendas',
    component: VendasListView,
    meta: { requerAutenticacao: true }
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
    redirect: '/vendas'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => {
  const token = obterToken();
  const usuario = obterUsuario();

  if (to.meta.requerAutenticacao && (!token || !usuario)) {
    return '/login';
  }

  if (to.path === '/login' && token && usuario) {
    return '/vendas';
  }

  if (
    to.meta.papeis &&
    !to.meta.papeis.includes(usuario?.papel)
  ) {
    return '/vendas';
  }

  return true;
});

export default router;
