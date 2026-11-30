import 'dotenv/config';
import bcrypt from 'bcrypt'; //importa a lib para gerar os hashes
import { PrismaClient } from '@prisma/client'; //importa o cliente gerado pelo prisma

const prisma = new PrismaClient();//intancia o cliente que gerencia a conexão com o banco

async function main() { 
  const senhaHash = await bcrypt.hash('123456', 10); //pega a senha e usa o nível de complexidade 10 e guarda a senha embaralhada em senhaHash

  await prisma.usuario.upsert({ // nao da erro se rodar o banco mais vezes, ja que cria se nao existe e atualiza se existe
    where: { email: 'admin@empresa.com' },
    update: {},
    create: {
      nome: 'Administrador',
      email: 'admin@empresa.com',
      senha_hash: senhaHash, //onde o valor de senhaHash é passado
      papel: 'admin',
    },
  });

  const vendedor1 = await prisma.usuario.upsert({
    where: { email: 'ana@empresa.com' },
    update: {},
    create: {
      nome: 'Ana Silva',
      email: 'ana@empresa.com',
      senha_hash: senhaHash,
      papel: 'vendedor',
    },
  });

  const vendedor2 = await prisma.usuario.upsert({
    where: { email: 'carlos@empresa.com' },
    update: {},
    create: {
      nome: 'Carlos Souza',
      email: 'carlos@empresa.com',
      senha_hash: senhaHash,
      papel: 'vendedor',
    },
  });

  await prisma.venda.deleteMany(); //Limpa a tabela vendas antes de inserir os dados de exemplo para nao duplicar

  await prisma.venda.createMany({
    data: [
      { cliente: 'Mercado Central', valor: 1250.50, data: new Date('2026-11-01T10:00:00Z'), vendedor_id: vendedor1.id },
      { cliente: 'Padaria Estrela', valor: 480.00, data: new Date('2026-11-02T14:30:00Z'), vendedor_id: vendedor1.id },
      { cliente: 'Oficina Alfa', valor: 3200.00, data: new Date('2026-11-03T09:15:00Z'), vendedor_id: vendedor1.id },
      { cliente: 'Farmácia Vida', valor: 890.90, data: new Date('2026-11-04T16:45:00Z'), vendedor_id: vendedor1.id },
      { cliente: 'Loja Horizonte', valor: 1540.00, data: new Date('2026-11-05T11:20:00Z'), vendedor_id: vendedor1.id },
      { cliente: 'Supermercado Sul', valor: 5100.75, data: new Date('2026-11-06T13:10:00Z'), vendedor_id: vendedor2.id },
      { cliente: 'Clínica Bem Estar', valor: 2300.00, data: new Date('2026-11-07T15:00:00Z'), vendedor_id: vendedor2.id },
      { cliente: 'Auto Peças Brasil', valor: 760.40, data: new Date('2026-11-08T08:50:00Z'), vendedor_id: vendedor2.id },
      { cliente: 'Restaurante Sabor', valor: 1980.00, data: new Date('2026-11-09T17:10:00Z'), vendedor_id: vendedor2.id },
      { cliente: 'Construtora Norte', valor: 8450.00, data: new Date('2026-11-10T10:40:00Z'), vendedor_id: vendedor2.id },
    ],
  });

  console.log('Seed finalizado com sucesso! Senha padrão dos usuários: 123456');
}

main()
  .catch((e) => { //se der um erro e recebe esse erro
    console.error(e); // mostra o erro
    process.exit(1); // para o código pq falhou
  })
  .finally(async () => { //quando finalizado encerra a conexão do prisma
    await prisma.$disconnect();
  });