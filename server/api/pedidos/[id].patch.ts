import { prisma } from '../../utils/prisma'
import { enviarEmail } from '../../utils/mailer'
import { assertManager } from '../../utils/managerAuth'

const STATUS_LABELS: Record<string, string> = {
  confirmado: 'Confirmado',
  processando: 'Processando',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
}

const RECEITA_STATUS_LABELS: Record<string, string> = {
  nao_aplicavel: 'Nao se aplica',
  pendente: 'Pendente',
  aprovada: 'Aprovada',
  rejeitada: 'Rejeitada',
}

const STATUSS_QUE_EXIGEM_RECEITA_APROVADA = new Set([
  'processando',
  'enviado',
  'entregue',
])

const STATUS_VALIDOS = new Set(Object.keys(STATUS_LABELS))
const RECEITA_STATUS_VALIDOS = new Set(Object.keys(RECEITA_STATUS_LABELS))

export default defineEventHandler(async (event) => {
  await assertManager(event)

  const config = useRuntimeConfig()
  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<{
    status?: string
    subtotal?: number
    frete?: number
    desconto?: number
    total?: number
    receitaStatus?: string
  }>(event)

  if (!id) {
    throw createError({ statusCode: 400, message: 'ID inválido' })
  }

  const statusEnviado = body?.status !== undefined
  const novoStatus = statusEnviado
    ? String(body?.status || '')
        .toLowerCase()
        .trim()
    : undefined
  const receitaStatusEnviado = body?.receitaStatus !== undefined
  const novaReceitaStatus = receitaStatusEnviado
    ? String(body?.receitaStatus || '')
        .toLowerCase()
        .trim()
    : undefined

  if (statusEnviado && !STATUS_VALIDOS.has(String(novoStatus))) {
    throw createError({
      statusCode: 400,
      message:
        'Status inválido. Use: confirmado, processando, enviado, entregue ou cancelado.',
    })
  }

  if (
    receitaStatusEnviado &&
    !RECEITA_STATUS_VALIDOS.has(String(novaReceitaStatus))
  ) {
    throw createError({
      statusCode: 400,
      message:
        'Status da receita inválido. Use: nao_aplicavel, pendente, aprovada ou rejeitada.',
    })
  }

  const atual = await prisma.pedido.findUnique({ where: { id } })
  if (!atual) {
    throw createError({ statusCode: 404, message: 'Pedido não encontrado' })
  }

  if (
    receitaStatusEnviado &&
    atual.receitaStatus === 'nao_aplicavel' &&
    novaReceitaStatus !== 'nao_aplicavel'
  ) {
    throw createError({
      statusCode: 400,
      message: 'Este pedido não exige validação de receita.',
    })
  }

  const receitaStatusFinal = receitaStatusEnviado
    ? novaReceitaStatus
    : atual.receitaStatus
  const statusFinal = statusEnviado ? novoStatus : atual.status

  if (
    atual.receitaStatus !== 'nao_aplicavel' &&
    STATUSS_QUE_EXIGEM_RECEITA_APROVADA.has(String(statusFinal)) &&
    receitaStatusFinal !== 'aprovada'
  ) {
    throw createError({
      statusCode: 400,
      message:
        'A receita precisa ser aprovada pelo gerente antes de o pedido avançar para processamento, envio ou entrega.',
    })
  }

  const semMudancaStatus = !statusEnviado || atual.status === novoStatus
  const semMudancaReceita =
    !receitaStatusEnviado || atual.receitaStatus === novaReceitaStatus
  const semAjusteFinanceiro =
    body?.subtotal === undefined &&
    body?.frete === undefined &&
    body?.desconto === undefined &&
    body?.total === undefined

  if (semMudancaStatus && semMudancaReceita && semAjusteFinanceiro) {
    return atual
  }

  const pedido = await prisma.pedido.update({
    where: { id },
    data: {
      status: novoStatus,
      subtotal:
        body?.subtotal !== undefined ? Number(body.subtotal) : undefined,
      frete: body?.frete !== undefined ? Number(body.frete) : undefined,
      desconto:
        body?.desconto !== undefined ? Number(body.desconto) : undefined,
      total: body?.total !== undefined ? Number(body.total) : undefined,
      receitaStatus: receitaStatusEnviado ? novaReceitaStatus : undefined,
      receitaValidadaEm: receitaStatusEnviado
        ? novaReceitaStatus === 'aprovada'
          ? new Date()
          : null
        : undefined,
    },
  })

  const linkPedido = `${config.appBaseUrl}/pedido/${pedido.id}`
  const statusLabel = STATUS_LABELS[pedido.status] || pedido.status
  const receitaStatusLabel =
    RECEITA_STATUS_LABELS[pedido.receitaStatus] || pedido.receitaStatus
  const mensagemReceitaText =
    receitaStatusEnviado && pedido.receitaStatus !== 'nao_aplicavel'
      ? `\nReceita médica: ${receitaStatusLabel}.`
      : ''
  const mensagemReceitaHtml =
    receitaStatusEnviado && pedido.receitaStatus !== 'nao_aplicavel'
      ? `<p>Receita médica: <strong>${receitaStatusLabel}</strong>.</p>`
      : ''

  try {
    const assuntoAtualizacao =
      receitaStatusEnviado && !statusEnviado
        ? `Receita do pedido #${pedido.id}: ${receitaStatusLabel}`
        : `Pedido #${pedido.id} atualizado para ${statusLabel}`

    await enviarEmail({
      to: pedido.clienteEmail,
      subject: assuntoAtualizacao,
      text: `Olá ${pedido.clienteNome},\n\nO status do seu pedido #${pedido.id} foi atualizado para: ${statusLabel}.${mensagemReceitaText}\n\nAcompanhe em: ${linkPedido}\n\nEquipe Pills Paradise`,
      html: `<p>Olá <strong>${pedido.clienteNome}</strong>,</p><p>O status do seu pedido <strong>#${pedido.id}</strong> foi atualizado para: <strong>${statusLabel}</strong>.</p>${mensagemReceitaHtml}<p>Acompanhe em: <a href="${linkPedido}">${linkPedido}</a></p><p>Equipe Pills Paradise</p>`,
    })
  } catch (erro) {
    console.warn('Falha ao enviar email de mudanca de status:', erro)
  }

  return pedido
})
