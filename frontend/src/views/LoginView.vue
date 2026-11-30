
<script setup>
import { ref } from 'vue'; //se o valor muda a tela muda
import { useRouter } from 'vue-router';
import { requisicao, salvarSessao } from '../services/api.js';

const router = useRouter();

const email = ref(''); //guarda os inputs
const senha = ref('');
const erro = ref('');
const carregando = ref(false); //estado de carregamento quando termina a api
const mostrarSenha = ref(false); //senha oculta

async function entrar() {
  erro.value = ''; //limpa mensagem antiga de erro
  carregando.value = true; //estado de carregamento da pag

  try {
    const dados = await requisicao('/auth/login', { //envia dados de login em json e espera a rsposta
      method: 'POST',
      body: JSON.stringify({
        email: email.value,
        senha: senha.value
      })
    });

    salvarSessao(dados.token, dados.usuario); //salva os dados
    router.push('/vendas'); // redireciona para vendas

  } catch (error) {
    erro.value = error.message;
  } finally { //roda sempre no fim
    carregando.value = false; // desliga o carregamento
  }
}
</script>

<template>
  <v-container fluid class="login-background fill-height">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="9" md="5" lg="4">

        <div class="text-center mb-6">
          <v-avatar color="primary" size="68" class="mb-4">
            <v-icon icon="mdi-chart-box" size="36" color="white" />
          </v-avatar>

          <h1 class="text-h4 font-weight-bold">
            Gestão de Vendas
          </h1>

          <p class="text-medium-emphasis mt-2">
            Controle suas vendas de forma simples.
          </p>
        </div>

        <v-card rounded="xl" elevation="8" class="pa-6 pa-sm-8">

          <v-card-title class="text-h5 font-weight-bold px-0">
            Bem-vindo!
          </v-card-title>

          <v-card-subtitle class="px-0 mb-5">
            Entre com seus dados para acessar o sistema.
          </v-card-subtitle>

          <v-form @submit.prevent="entrar">

            <label class="field-label">E-mail</label>

            <v-text-field
              v-model="email"
              placeholder="seu@email.com"
              prepend-inner-icon="mdi-email-outline"
              type="email"
              variant="outlined"
              density="comfortable"
              color="primary"
              rounded="lg"
              required
              hide-details="auto"
              class="mb-4"
            />

            <label class="field-label">Senha</label>

            <v-text-field
              v-model="senha"
              placeholder="Digite sua senha"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="mostrarSenha ? 'mdi-eye-off' : 'mdi-eye'"
              :type="mostrarSenha ? 'text' : 'password'"
              @click:append-inner="mostrarSenha = !mostrarSenha"
              variant="outlined"
              density="comfortable"
              color="primary"
              rounded="lg"
              required
              hide-details="auto"
              class="mb-2"
            />

            <v-alert
              v-if="erro"
              type="error"
              variant="tonal"
              density="compact"
              class="mb-4"
            >
              {{ erro }}
            </v-alert>

            <v-btn
              type="submit"
              color="primary"
              block
              size="large"
              rounded="lg"
              elevation="2"
              :loading="carregando"
              class="mt-4"
            >
              Entrar no sistema
              <v-icon end icon="mdi-arrow-right" />
            </v-btn>

          </v-form>

          <v-divider class="my-6" />

          <p class="text-center text-caption text-medium-emphasis">
            Sistema de Gestão de Vendas
          </p>

        </v-card>

        <p class="text-center text-caption text-medium-emphasis mt-6">
          © 2026 Gestão de Vendas
        </p>

      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.login-background {
  background: linear-gradient(
    135deg,
    #f4efff 0%,
    #faf9fd 50%,
    #eee7fa 100%
  );
  min-height: 100vh;
}

.field-label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #484052;
}

</style>
