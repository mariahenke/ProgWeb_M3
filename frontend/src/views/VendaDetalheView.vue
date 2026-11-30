
<script setup>
import { ref, onMounted } from 'vue'; //roda auto assim que componente termina de ser montado na tela
import { useRoute, useRouter } from 'vue-router';
import { requisicao } from '../services/api.js'; //função de requisição

const route = useRoute(); //guarda as info da rota atual usado depois em route.params.id
const router = useRouter(); //controlador de navegação voltar e etc

const venda = ref(null); //começa nulo
const carregando = ref(true);
const erro = ref('');

async function carregarVenda() { //busca os detalhes de venda no servidor
  try {
    carregando.value = true;

    const resposta = await requisicao(`/vendas/${route.params.id}`);

    venda.value = resposta.venda || resposta;

  } catch (error) {
    erro.value = error.message || 'Não foi possível carregar a venda.';
  } finally {
    carregando.value = false;
  }
}

function formatarValor(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function formatarData(data) {
  return new Date(data).toLocaleDateString('pt-BR', {
    timeZone: 'UTC'
  });
}

onMounted(carregarVenda);
</script>

<template>
  <v-container class="pagina-detalhes pa-6">

    <v-btn
      color="primary"
      variant="text"
      prepend-icon="mdi-arrow-left"
      class="mb-5"
      @click="router.push('/vendas')"
    >
      Voltar para vendas
    </v-btn>

    <div class="mb-6">
      <h1 class="text-h4 font-weight-bold">
        Detalhes da venda
      </h1>

      <p class="text-medium-emphasis">
        Consulte as informações completas da venda.
      </p>
    </div>

    <v-card rounded="lg" elevation="2">

      <v-card-text v-if="carregando" class="text-center pa-10">
        <v-progress-circular
          indeterminate
          color="primary"
        />
        <p class="mt-3">Carregando detalhes...</p>
      </v-card-text>

      <v-card-text v-else-if="erro">
        <v-alert type="error" variant="tonal">
          {{ erro }}
        </v-alert>
      </v-card-text>

      <v-card-text v-else-if="venda" class="pa-6">

        <div class="d-flex align-center ga-3 mb-6">
          <v-avatar color="primary" size="52">
            <v-icon icon="mdi-receipt-text" color="white" size="28" />
          </v-avatar>

          <div>
            <div class="text-h6 font-weight-bold">
              Venda #{{ venda.id }}
            </div>

            <v-chip color="success" size="small" variant="tonal">
              Registrada
            </v-chip>
          </div>
        </div>

        <v-divider class="mb-5" />

        <div class="text-subtitle-1 font-weight-bold mb-3">
          Informações da venda
        </div>

        <v-row>
          <v-col cols="12" md="6">
            <div class="text-caption text-medium-emphasis">Cliente</div>
            <div class="text-body-1 font-weight-medium">
              {{ venda.cliente }}
            </div>
          </v-col>

          <v-col cols="12" md="6">
            <div class="text-caption text-medium-emphasis">Valor</div>
            <div class="text-h6 text-success font-weight-bold">
              {{ formatarValor(venda.valor) }}
            </div>
          </v-col>

          <v-col cols="12" md="6">
            <div class="text-caption text-medium-emphasis">Data</div>
            <div class="text-body-1">
              {{ formatarData(venda.data) }}
            </div>
          </v-col>

          <v-col cols="12" md="6">
            <div class="text-caption text-medium-emphasis">ID da venda</div>
            <div class="text-body-1">
              {{ venda.id }}
            </div>
          </v-col>
        </v-row>

        <v-divider class="my-5" />

        <div class="text-subtitle-1 font-weight-bold mb-3">
          Informações do vendedor
        </div>

        <v-row>
          <v-col cols="12" md="6">
            <div class="text-caption text-medium-emphasis">Nome</div>
            <div class="text-body-1">
              {{ venda.vendedor?.nome || 'Não informado' }}
            </div>
          </v-col>

          <v-col cols="12" md="6">
            <div class="text-caption text-medium-emphasis">E-mail</div>
            <div class="text-body-1">
              {{ venda.vendedor?.email || 'Não informado' }}
            </div>
          </v-col>
        </v-row>

      </v-card-text>
    </v-card>

  </v-container>
</template>

<style scoped>
.pagina-detalhes {
  min-height: 100vh;
  background: #f7f6fa;
}
</style>
