import { prisma } from '../../utils/prisma'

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
  const usuarioId = Number(query.usuarioId)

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
