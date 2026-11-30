# ProgWeb_M3

## Tecnologias utilizadas

- **Frontend:** Vue, CSS
- **Backend:** Node.js, Express, Prisma
- **Banco de Dados:** MySQL

## Criar o banco

```bash
cd backend
npm install
npx prisma migrate dev
```

## Popular o banco

```bash
npx prisma db seed
```

## Executar o backend

```bash
npm run dev
```

## Executar o frontend

```bash
cd frontend
npm install
npm run dev
```

## Usuários de teste

| Email             | Senha  | Papel    |
|-------------------|--------|----------|
| admin@empresa.com | 123456 | admin    |
| ana@empresa.com   | 123456 | vendedor |
