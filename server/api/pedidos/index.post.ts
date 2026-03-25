import { prisma } from '../../utils/prisma'
import { enviarEmail } from '../../utils/mailer'

const STATUS_LABELS: Record<string, string> = {
  confirmado: 'Confirmado',
  processando: 'Processando',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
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

  const linkPedido = `${config.appBaseUrl}/pedido/${pedido.id}`
  const statusLabel = STATUS_LABELS[pedido.status] || pedido.status

  try {
    await enviarEmail({
      to: pedido.clienteEmail,
      subject: `Pedido #${pedido.id} confirmado`,
      text: `Olá ${pedido.clienteNome},\n\nSeu pedido #${pedido.id} foi confirmado.\nStatus: ${statusLabel}\nTotal: R$ ${pedido.total.toFixed(2)}\n\nAcompanhe em: ${linkPedido}\n\nEquipe Pills Paradise`,
      html: `<p>Olá <strong>${pedido.clienteNome}</strong>,</p><p>Seu pedido <strong>#${pedido.id}</strong> foi confirmado.</p><p>Status: <strong>${statusLabel}</strong><br/>Total: <strong>R$ ${pedido.total.toFixed(2)}</strong></p><p>Acompanhe em: <a href="${linkPedido}">${linkPedido}</a></p><p>Equipe Pills Paradise</p>`,
    })
  } catch (erro) {
    console.warn('Falha ao enviar email de confirmacao:', erro)
  }

  return pedido
})
