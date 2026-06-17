import { prisma } from '../../utils/prisma'
import { enviarEmail } from '../../utils/mailer'

const STATUS_LABELS: Record<string, string> = {
  confirmado: 'Confirmado',
  processando: 'Processando',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
}

const RECEITA_UPLOAD_PREFIX = '/uploads/prescricoes/'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)
  const {
    usuarioId,
    cliente,
    itens,
    subtotal,
    frete,
    desconto,
    total,
    receita,
  } = body
  const itensPedido = Array.isArray(itens) ? itens : []

  if (!usuarioId || itensPedido.length === 0) {
    throw createError({
      statusCode: 400,
      message: 'Dados do pedido incompletos',
    })
  }

  const itemIds = Array.from(
    new Set(
      itensPedido
        .map((item: any) => Number(item?.id))
        .filter((id) => Number.isInteger(id) && id > 0),
    ),
  )

  const produtos = await (prisma as any).produto.findMany({
    where: { id: { in: itemIds } },
    select: {
      id: true,
      nome: true,
      exigeReceita: true,
    },
  })

  if (produtos.length !== itemIds.length) {
    throw createError({
      statusCode: 400,
      message: 'Um ou mais itens do pedido não existem mais no catálogo.',
    })
  }

  const produtoPorId = new Map<number, any>(
    produtos.map((produto: any) => [produto.id, produto]),
  )
  const produtosControlados = produtos.filter(
    (produto: any) => produto.exigeReceita,
  )
  const receitaArquivoUrl = String(receita?.arquivoUrl || '').trim()

  if (
    produtosControlados.length > 0 &&
    (!receitaArquivoUrl || !receitaArquivoUrl.startsWith(RECEITA_UPLOAD_PREFIX))
  ) {
    const nomes = produtosControlados
      .map((produto: any) => produto.nome)
      .join(', ')
    throw createError({
      statusCode: 400,
      message: `Envie uma receita médica válida para concluir a compra de: ${nomes}.`,
    })
  }

  const pedido = await (prisma as any).pedido.create({
    data: {
      usuarioId: Number(usuarioId),
      status: 'confirmado',
      receitaArquivoUrl:
        produtosControlados.length > 0 ? receitaArquivoUrl : null,
      receitaStatus:
        produtosControlados.length > 0 ? 'pendente' : 'nao_aplicavel',
      receitaEnviadaEm: produtosControlados.length > 0 ? new Date() : null,
      receitaValidadaEm: null,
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
        create: itensPedido.map((item: any) => {
          const produto = produtoPorId.get(Number(item.id))

          return {
            produtoId: Number(item.id),
            nome: produto?.nome || item.nome,
            preco: Number(item.preco),
            quantidade: Number(item.quantidade),
          }
        }),
      },
    },
    include: { itens: true },
  })

  const linkPedido = `${config.appBaseUrl}/pedido/${pedido.id}`
  const statusLabel = STATUS_LABELS[pedido.status] || pedido.status
  const avisoReceitaTexto =
    pedido.receitaStatus === 'pendente'
      ? '\nReceita médica: aguardando validação da equipe.'
      : ''
  const avisoReceitaHtml =
    pedido.receitaStatus === 'pendente'
      ? '<p>Receita médica: <strong>aguardando validação da equipe</strong>.</p>'
      : ''

  try {
    await enviarEmail({
      to: pedido.clienteEmail,
      subject: `Pedido #${pedido.id} confirmado`,
      text: `Olá ${pedido.clienteNome},\n\nSeu pedido #${pedido.id} foi confirmado.\nStatus: ${statusLabel}\nTotal: R$ ${pedido.total.toFixed(2)}${avisoReceitaTexto}\n\nAcompanhe em: ${linkPedido}\n\nEquipe Pills Paradise`,
      html: `<p>Olá <strong>${pedido.clienteNome}</strong>,</p><p>Seu pedido <strong>#${pedido.id}</strong> foi confirmado.</p><p>Status: <strong>${statusLabel}</strong><br/>Total: <strong>R$ ${pedido.total.toFixed(2)}</strong></p>${avisoReceitaHtml}<p>Acompanhe em: <a href="${linkPedido}">${linkPedido}</a></p><p>Equipe Pills Paradise</p>`,
    })
  } catch (erro) {
    console.warn('Falha ao enviar email de confirmacao:', erro)
  }

  return pedido
})
