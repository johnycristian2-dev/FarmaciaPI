import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))

  if (!id) {
    throw createError({ statusCode: 400, message: 'ID inválido' })
  }

  const p = await prisma.pedido.findUnique({
    where: { id },
    include: { itens: true },
  })

  if (!p) {
    throw createError({ statusCode: 404, message: 'Pedido não encontrado' })
  }

  return {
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
  }
})
