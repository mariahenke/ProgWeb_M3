
import prisma from '../config/prisma.js'; // acesso ao banco
import bcrypt from 'bcrypt'; // lib para comparar as senhas, a digitada e a do banco
import jwt from 'jsonwebtoken'; //gera o token

//Controle de autenticação - recebe Email e senha, verifica se estão corretos no banco, se estiveerem gera o token de acesso

export async function login(req, res) {
  try {
    const { email, senha } = req.body; //req.body contem os dados enviados na requisição

    // Verifica se os campos foram preenchidos
    if (!email || !senha) {
      return res.status(400).json({ // Bad request, problema na requisição
        mensagem: 'Informe o e-mail e a senha.'
      });
    }

    // Procura o usuário pelo e-mail
    const usuario = await prisma.usuario.findUnique({  
      where: { email }
    });

    if (!usuario) { // se nao encontrar nenhum usuário
      return res.status(401).json({ // Unauthorized
        mensagem: 'E-mail ou senha incorretos.'
      });
    }

    // Compara a senha digitada com o hash salvo no banco
    const senhaCorreta = await bcrypt.compare(
      senha,
      usuario.senha_hash
    );

    if (!senhaCorreta) { // se a senha estiver incorreta 
      return res.status(401).json({  // Unauthorized
        mensagem: 'E-mail ou senha incorretos.'
      });
    }

    // Gera o token de autenticação
    const token = jwt.sign( 
      {
        id: usuario.id,
        papel: usuario.papel
      },
      process.env.JWT_SECRET,  //assina o token com a chave do .env
      { expiresIn: '1h' }
    );

    return res.status(200).json({   // se todas  as verificações forem aprovadas
      mensagem: 'Login realizado com sucesso!', //retorna
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        papel: usuario.papel
      }
    });

  } catch (erro) { 
    console.error('Erro no login:', erro);

    return res.status(500).json({ // falha no servidor
      mensagem: 'Erro interno ao realizar login.'
    });
  }
}
