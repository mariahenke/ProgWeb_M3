
import prisma from '../config/prisma.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export async function login(req, res) {
  try {
    const { email, senha } = req.body;

    // Verifica se os campos foram preenchidos
    if (!email || !senha) {
      return res.status(400).json({
        mensagem: 'Informe o e-mail e a senha.'
      });
    }

    // Procura o usuário pelo e-mail
    const usuario = await prisma.usuario.findUnique({
      where: { email }
    });

    // Verifica se o usuário existe
    if (!usuario) {
      return res.status(401).json({
        mensagem: 'E-mail ou senha incorretos.'
      });
    }

    // Compara a senha digitada com o hash salvo no banco
    const senhaCorreta = await bcrypt.compare(
      senha,
      usuario.senha_hash
    );

    if (!senhaCorreta) {
      return res.status(401).json({
        mensagem: 'E-mail ou senha incorretos.'
      });
    }

    // Gera o token de autenticação
    const token = jwt.sign(
      {
        id: usuario.id,
        papel: usuario.papel
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // Retorna os dados necessários, sem a senha
    return res.status(200).json({
      mensagem: 'Login realizado com sucesso!',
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

    return res.status(500).json({
      mensagem: 'Erro interno ao realizar login.'
    });
  }
}
