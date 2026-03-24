import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { usuarioId, cliente, itens, subtotal, frete, desconto, total } = body

  if (!usuarioId || !itens?.length) {
    throw createError({
      statusCode: 400,
      message: 'Dados do pedido incompletos',
    })
  }

  const pedido = await prisma.pedido.create({
    data: {
      usuarioId: Number(usuarioId),
      status: 'confirmado',
      clienteNome: cliente.nome,
      clienteEmail: cliente.email,
      clienteTelefone: cliente.telefone || null,
      clienteCep: cliente.cep || null,
      clienteEndereco: cliente.endereco || null,
      clienteNumero: cliente.numero || null,
      clienteComplemento: cliente.complemento || null,
      clienteBairro: cliente.bairro || null,
      clienteCidade: cliente.cidade || null,
      clienteEstado: cliente.estado || null,
      pagamento: cliente.pagamento || null,
      subtotal: Number(subtotal),
      frete: Number(frete),
      desconto: Number(desconto),
      total: Number(total),
      itens: {
        create: itens.map((item: any) => ({
          produtoId: Number(item.id),
          nome: item.nome,
          preco: Number(item.preco),
          quantidade: Number(item.quantidade),
        })),
      },
    },
    include: { itens: true },
  })

  return pedido
})
