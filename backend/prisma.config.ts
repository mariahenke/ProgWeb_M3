import 'dotenv/config';
import { defineConfig } from 'prisma/config'; //importa o helper de configuração do prisma

export default defineConfig({
  earlyAccess: true, //habilita os recursos de configuração
  schema: 'prisma/schema.prisma', //onde ta o schema
  migrations: { //onde os migrations são armazenadas
    path: 'prisma/migrations',
  },
});