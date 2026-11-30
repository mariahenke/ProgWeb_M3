
<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { requisicao, obterUsuario, encerrarSessao } from '../services/api.js';

const router = useRouter();

const vendas = ref([]);
const carregando = ref(true);
const erro = ref('');

const usuario = obterUsuario();
const ehAdmin = usuario?.papel === 'admin';

// Busca as vendas no backend
async function carregarVendas() {
  try {
    carregando.value = true;
    erro.value = ''; //limpa os erros antigos

    const resposta = await requisicao('/vendas'); //pede a lista de vendas ao back e espera

    vendas.value = Array.isArray(resposta)
      ? resposta //se for array usa a resposta
      : resposta.vendas || []; // se naõ for pega a resposta ou nulo

  } catch (error) {
    erro.value = error.message || 'Não foi possível carregar as vendas.';
  } finally {
    carregando.value = false;
  }
}

// Formata o valor em reais
function formatarValor(valor) {
  return Number(valor).toLocaleString('pt-BR', { //vira numero antes de formatar
    style: 'currency',
    currency: 'BRL'
  });
}

// Formata a data
function formatarData(data) {
  return new Date(data).toLocaleDateString('pt-BR', {
    timeZone: 'UTC'
  });
}

// Abre os detalhes da venda
function verDetalhes(id) {
  router.push(`/vendas/${id}`);
}

// Encerra a sessão
function sair() {
  encerrarSessao();
  router.push('/login');
}

onMounted(carregarVendas);
</script>

<template>
  <v-container fluid class="pagina-vendas pa-6">

    <!-- Cabeçalho -->
    <v-row align="center" class="mb-6">
      <v-col>
        <div class="d-flex align-center ga-3">
          <v-avatar color="primary" size="48">
            <v-icon icon="mdi-chart-box" color="white" />
          </v-avatar>

          <div>
            <h1 class="text-h4 font-weight-bold">
              Gestão de Vendas
            </h1>

            <p class="text-medium-emphasis">
              Bem-vindo(a), {{ usuario?.nome }}
            </p>
          </div>
        </div>
      </v-col>

      <v-col cols="auto">
        <v-btn
          color="error"
          variant="outlined"
          prepend-icon="mdi-logout"
          @click="sair"
        >
          Sair
        </v-btn>
      </v-col>
    </v-row>

    <!-- Informações -->
    <v-row class="mb-4">
      <v-col cols="12" md="4">
        <v-card rounded="lg" elevation="2" class="pa-4">
          <div class="d-flex align-center ga-3">
            <v-avatar color="deep-purple-lighten-4">
              <v-icon icon="mdi-receipt-text" color="primary" />
            </v-avatar>

            <div>
              <div class="text-body-2 text-medium-emphasis">
                Total de vendas
              </div>

              <div class="text-h5 font-weight-bold">
                {{ vendas.length }}
              </div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Carregamento -->
    <v-card rounded="lg" elevation="2">

      <v-card-title class="pa-5 d-flex align-center justify-space-between">
        <span class="text-h6 font-weight-bold">
          Vendas registradas
        </span>

        <v-chip color="primary" variant="tonal">
          {{ ehAdmin ? 'Administrador' : 'Vendedor' }}
        </v-chip>
      </v-card-title>

      <v-divider />

      <v-card-text v-if="carregando" class="text-center pa-10">
        <v-progress-circular
          indeterminate
          color="primary"
        />

        <p class="mt-3">Carregando vendas...</p>
      </v-card-text>

      <v-card-text v-else-if="erro">
        <v-alert type="error" variant="tonal">
          {{ erro }}
        </v-alert>

        <v-btn color="primary" class="mt-3" @click="carregarVendas">
          Tentar novamente
        </v-btn>
      </v-card-text>

      <v-card-text v-else-if="vendas.length === 0" class="text-center pa-10">
        <v-icon icon="mdi-inbox-outline" size="48" color="grey" />

        <p class="mt-3">Nenhuma venda encontrada.</p>
      </v-card-text>

      <!-- Tabela -->
      <v-table v-else hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>Valor</th>
            <th>Data</th>
            <th v-if="ehAdmin">Vendedor</th>
            <th v-if="ehAdmin">Ações</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="venda in vendas" :key="venda.id">
            <td>#{{ venda.id }}</td>

            <td class="font-weight-medium">
              {{ venda.cliente }}
            </td>

            <td class="text-success font-weight-bold">
              {{ formatarValor(venda.valor) }}
            </td>

            <td>
              {{ formatarData(venda.data) }}
            </td>

            <td v-if="ehAdmin">
              {{ venda.vendedor?.nome || 'Não informado' }}
            </td>

            <td v-if="ehAdmin">
              <v-btn
                color="primary"
                size="small"
                variant="tonal"
                prepend-icon="mdi-eye"
                @click="verDetalhes(venda.id)"
              >
                Detalhes
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>

    </v-card>

    <div class="text-center text-medium-emphasis text-caption mt-6">
      Sistema de Gestão de Vendas
    </div>

  </v-container>
</template>

<style scoped>
.pagina-vendas {
  min-height: 100vh;
  background: #f7f6fa;
}

.v-card {
  border: 1px solid #eee9f5;
}
</style>
