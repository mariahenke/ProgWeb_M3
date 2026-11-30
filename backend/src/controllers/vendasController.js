
import prisma from '../config/prisma.js'; // consulta banco

export async function listarVendas(req, res) {  // função lista as vendas conforme o tipo de usuario
  try {
    let vendas; // let pq recebe dados diferentes dependendo do usuário

    if (req.usuario.papel === 'admin') {
      vendas = await prisma.venda.findMany({ // busca os registros de venda incluindo info de nome e data da venda do vendedor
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
          vendedor_id: req.usuario.id // para o vendedor acessar apenas suas vendas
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

    return res.status(200).json(vendas); //retorna ok as vendas json

  } catch (erro) {
    console.error('Erro ao listar vendas:', erro);

    return res.status(500).json({ //falha no servidor
      mensagem: 'Erro ao buscar vendas.'
    });
  }
}

export async function buscarVendaPorId(req, res) { //função que busca os detalhes de uma venda especifica
  try {
    const id = Number(req.params.id); // pega o id da url e transforma em número ex:api/vendas/5

    // Verifica se o ID é válido
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ //erro na requisição
        mensagem: 'ID da venda inválido.'
      });
    }

    const venda = await prisma.venda.findUnique({ //procura venda especifica e retorna o nome e email do vendedor nso detalhes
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
      return res.status(404).json({ //not found
        mensagem: 'Venda não encontrada.'
      });
    }

    return res.status(200).json(venda); //retorna as vendas json ok

  } catch (erro) {
    console.error('Erro ao buscar venda:', erro);

    return res.status(500).json({  //falha no servidor
      mensagem: 'Erro ao buscar detalhes da venda.'
    });
  }
}
