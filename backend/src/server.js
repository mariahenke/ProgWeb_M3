import 'dotenv/config'; //carrega as variaveis do sistema
import app from './app.js'; //configuração do app.js

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => { //escutar as requisições, quando o servidor ta funcionanod retorna msg
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});