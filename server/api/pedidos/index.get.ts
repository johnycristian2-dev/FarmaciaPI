import { prisma } from '../../utils/prisma'
import { assertManager } from '../../utils/managerAuth'

const mapCliente = (p: any) => ({
  ...p,
  cliente: {
    nome: p.clienteNome,
    email: p.clienteEmail,
    telefone: p.clienteTelefone,
    cep: p.clienteCep,
    endereco: p.clienteEndereco,
    numero: p.clienteNumero,
    complemento: p.clienteComplemento,
    bairro: p.clienteBairro,
    cidade: p.clienteCidade,
    estado: p.clienteEstado,
    pagamento: p.pagamento,
  },
})

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const listarTodos = String(query.all || '') === '1'
  const usuarioId = Number(query.usuarioId)

  if (listarTodos) {
    await assertManager(event)

    const pedidos = await prisma.pedido.findMany({
      include: { itens: true },
      orderBy: { dataCompra: 'desc' },
    })

    return pedidos.map(mapCliente)
  }

  if (!usuarioId) {
    throw createError({ statusCode: 400, message: 'usuarioId é obrigatório' })
  }

  const pedidos = await prisma.pedido.findMany({
    where: { usuarioId },
    include: { itens: true },
    orderBy: { dataCompra: 'desc' },
  })

  return pedidos.map(mapCliente)
})
