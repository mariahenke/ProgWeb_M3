
import prisma from '../config/prisma.js';

export async function listarVendas(req, res) {
  try {
    let vendas;

    // Se for administrador, consulta todas as vendas
    if (req.usuario.papel === 'admin') {
      vendas = await prisma.venda.findMany({
        include: {
          vendedor: {
            select: {
              nome: true
            }
          }
        },
        orderBy: {
          data: 'desc'
        }
      });
    } else {
      // Se for vendedor, consulta somente suas vendas
      vendas = await prisma.venda.findMany({
        where: {
          vendedor_id: req.usuario.id
        },
        include: {
          vendedor: {
            select: {
              nome: true
            }
          }
        },
        orderBy: {
          data: 'desc'
        }
      });
    }

    return res.status(200).json(vendas);

  } catch (erro) {
    console.error('Erro ao listar vendas:', erro);

    return res.status(500).json({
      mensagem: 'Erro ao buscar vendas.'
    });
  }
}

export async function buscarVendaPorId(req, res) {
  try {
    const id = Number(req.params.id);

    // Verifica se o ID é válido
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        mensagem: 'ID da venda inválido.'
      });
    }

    const venda = await prisma.venda.findUnique({
      where: { id },
      include: {
        vendedor: {
          select: {
            nome: true,
            email: true
          }
        }
      }
    });

    if (!venda) {
      return res.status(404).json({
        mensagem: 'Venda não encontrada.'
      });
    }

    return res.status(200).json(venda);

  } catch (erro) {
    console.error('Erro ao buscar venda:', erro);

    return res.status(500).json({
      mensagem: 'Erro ao buscar detalhes da venda.'
    });
  }
}
