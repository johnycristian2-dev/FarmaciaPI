import { prisma } from '../utils/prisma'

interface ProdutoCatalogo {
  id: number
  nome: string
  preco: number
  frete: number
  estoque: number
  aliases: string[]
}

const CATALOGO_PRODUTOS: ProdutoCatalogo[] = [
  {
    id: 1,
    nome: 'Paracetamol 500mg',
    preco: 12.5,
    frete: 4.5,
    estoque: 45,
    aliases: ['paracetamol', 'paracetamol 500mg'],
  },
  {
    id: 2,
    nome: 'Dipirona 500mg',
    preco: 8.9,
    frete: 4,
    estoque: 60,
    aliases: ['dipirona', 'dipirona 500mg'],
  },
  {
    id: 3,
    nome: 'Vitamina C 1000mg',
    preco: 22,
    frete: 5.5,
    estoque: 38,
    aliases: ['vitamina c', 'vitamina c 1000mg'],
  },
  {
    id: 4,
    nome: 'Omeprazol 20mg',
    preco: 15.75,
    frete: 4.8,
    estoque: 52,
    aliases: ['omeprazol', 'omeprazol 20mg'],
  },
  {
    id: 5,
    nome: 'Antialergico Loratadina',
    preco: 18.5,
    frete: 5,
    estoque: 41,
    aliases: ['loratadina', 'antialergico', 'antialergico loratadina'],
  },
  {
    id: 6,
    nome: 'Complexo B',
    preco: 24.9,
    frete: 6,
    estoque: 35,
    aliases: ['complexo b'],
  },
  {
    id: 7,
    nome: 'Ibuprofeno 400mg',
    preco: 16.8,
    frete: 4.7,
    estoque: 50,
    aliases: ['ibuprofeno', 'ibuprofeno 400mg'],
  },
  {
    id: 8,
    nome: 'Soro Fisiologico',
    preco: 9.9,
    frete: 3.5,
    estoque: 72,
    aliases: ['soro', 'soro fisiologico'],
  },
]

const STATUS_LABELS: Record<string, string> = {
  confirmado: 'Confirmado',
  processando: 'Processando',
  enviado: 'Enviado',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
}

const formatarData = (data: Date) =>
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(data))

const formatarMoeda = (valor: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor)

const normalizarTexto = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const escapeRegex = (texto: string) =>
  texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const dataPrevistaEntrega = (dataBase: Date) => {
  const previsao = new Date(dataBase)
  previsao.setDate(previsao.getDate() + 1)
  return formatarData(previsao)
}

const montarRespostaRastreamento = (pedido: {
  id: number
  status: string
  dataCompra: Date
  total: number
  clienteCidade: string | null
}) => {
  const status = STATUS_LABELS[pedido.status] || pedido.status
  const partes = [
    `Pedido #${pedido.id}: ${status}.`,
    `Atualizado em ${formatarData(pedido.dataCompra)}.`,
    `Total ${formatarMoeda(pedido.total)}.`,
  ]

  if (pedido.status === 'enviado') {
    const cidadeEntrega = pedido.clienteCidade || 'cidade nao informada'
    partes.push(`Entrega para ${cidadeEntrega}.`)
    partes.push(`Previsao: ${dataPrevistaEntrega(pedido.dataCompra)}.`)
  }

  return partes.join(' ')
}

const obterIdPedidoDaMensagem = (mensagem: string) => {
  const match = mensagem.match(/(?:pedido\s*#?\s*|#)(\d{1,10})/i)
  if (match?.[1]) return Number(match[1])

  const fallback = mensagem.match(/\b(\d{1,10})\b/)
  return fallback?.[1] ? Number(fallback[1]) : null
}

const ehIntencaoRastreamento = (mensagem: string) =>
  /(rastrear|rastreio|rastreamento|status|acompanhar|pedido)/i.test(mensagem)

const ehIntencaoOrcamento = (mensagem: string) =>
  /(orcamento|orçamento|cotacao|cotação|simular|quanto fica|valor total)/i.test(
    mensagem,
  )

const ehIntencaoReembolso = (mensagem: string) =>
  /(reembolso|estorno|devolucao|devolução|troca|cancelar|arrependimento)/i.test(
    mensagem,
  )

const detectarProdutoNoTexto = (
  textoNormalizado: string,
  produto: ProdutoCatalogo,
) => {
  return produto.aliases.some((alias) =>
    textoNormalizado.includes(normalizarTexto(alias)),
  )
}

const extrairQuantidade = (textoNormalizado: string, aliases: string[]) => {
  for (const alias of aliases) {
    const aliasNormalizado = normalizarTexto(alias)
    const aliasEscapado = escapeRegex(aliasNormalizado)

    const regexAntes = new RegExp(`(\\d{1,3})\\s*(?:x\\s*)?${aliasEscapado}`)
    const regexDepois = new RegExp(`${aliasEscapado}\\s*(?:x\\s*)?(\\d{1,3})`)

    const matchAntes = textoNormalizado.match(regexAntes)
    if (matchAntes?.[1]) return Math.max(1, Number(matchAntes[1]))

    const matchDepois = textoNormalizado.match(regexDepois)
    if (matchDepois?.[1]) return Math.max(1, Number(matchDepois[1]))
  }

  return 1
}

const montarOrcamento = (mensagem: string) => {
  const textoNormalizado = normalizarTexto(mensagem)
  const produtosDetectados = CATALOGO_PRODUTOS.filter((produto) =>
    detectarProdutoNoTexto(textoNormalizado, produto),
  ).slice(0, 6)

  if (produtosDetectados.length === 0) {
    return {
      resposta:
        'Para orcamento, diga os produtos e quantidades. Ex: "2 paracetamol e 1 dipirona".',
    }
  }

  const itens = produtosDetectados.map((produto) => {
    const quantidade = extrairQuantidade(textoNormalizado, produto.aliases)
    const subtotalItem = quantidade * produto.preco
    const freteItem = quantidade * produto.frete

    return {
      ...produto,
      quantidade,
      subtotalItem,
      freteItem,
    }
  })

  const subtotal = itens.reduce((acc, item) => acc + item.subtotalItem, 0)
  const frete = itens.reduce((acc, item) => acc + item.freteItem, 0)
  const total = subtotal + frete

  const resumoItens = itens
    .map(
      (item) =>
        `${item.quantidade}x ${item.nome} (${formatarMoeda(item.subtotalItem)} + frete ${formatarMoeda(item.freteItem)})`,
    )
    .join('; ')

  const alertaEstoque = itens.some((item) => item.quantidade > item.estoque)
    ? ' Atenção: quantidade acima do estoque em um ou mais itens.'
    : ''

  return {
    resposta: `Orcamento: ${resumoItens}. Subtotal ${formatarMoeda(subtotal)}; frete ${formatarMoeda(frete)}; total ${formatarMoeda(total)}.${alertaEstoque}`,
  }
}

const responderFaqPadrao = (mensagem: string) => {
  const texto = normalizarTexto(mensagem)

  if (
    /(reembolso|estorno|devolucao|devolução|troca|arrependimento|cancelar)/.test(
      texto,
    )
  ) {
    return {
      resposta:
        'Reembolso: solicite em ate 7 dias corridos do recebimento. Estorno ocorre em 5 a 10 dias uteis, conforme meio de pagamento.',
    }
  }

  if (/(frete|entrega|prazo)/.test(texto)) {
    return {
      resposta:
        'Entrega em ate 24h. O frete e calculado por produto, conforme os itens e as quantidades do pedido.',
    }
  }

  if (/(pagamento|pix|credito|debito|cartao|cartão)/.test(texto)) {
    return {
      resposta:
        'Aceitamos PIX, cartao de credito e cartao de debito. O pagamento e confirmado antes da separacao do pedido.',
    }
  }

  if (/(atendimento|suporte|contato|horario|horário)/.test(texto)) {
    return {
      resposta:
        'Atendimento: 1800-FARMACIA e contato@pillsparadise.com. Se preferir, continuo o suporte por aqui no chat.',
    }
  }

  return null
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { mensagem, historico, usuarioId } = body
  const config = useRuntimeConfig()
  const systemInstruction = `Você é um agente de suporte ao cliente da farmácia Pills Paradise.
Responda sempre em português, seja atencioso e profissional.
Limite as respostas a 150 caracteres quando possível.
Você pode ajudar com:
- Informações sobre pedidos e rastreamento
- Políticas de entrega
- Devoluções e trocas
- Dúvidas gerais sobre produtos
NÃO forneça orientações médicas. Se o cliente perguntar sobre medicamentos específicos, diga que deve consultar um farmacêutico.`

  if (!mensagem) {
    throw createError({
      statusCode: 400,
      message: 'Mensagem vazia',
    })
  }

  const apiKey = config.geminiApiKey

  if (!apiKey) {
    throw createError({
      statusCode: 500,
      message: 'Chave da API Gemini não configurada',
    })
  }

  try {
    if (ehIntencaoOrcamento(mensagem)) {
      return montarOrcamento(mensagem)
    }

    if (ehIntencaoReembolso(mensagem)) {
      return (
        responderFaqPadrao(mensagem) || {
          resposta:
            'Para reembolso, informe o numero do pedido e o motivo. Eu te guio no processo.',
        }
      )
    }

    const respostaFaq = responderFaqPadrao(mensagem)
    if (respostaFaq) {
      return respostaFaq
    }

    if (ehIntencaoRastreamento(mensagem)) {
      const idPedido = obterIdPedidoDaMensagem(mensagem)
      const usuarioIdNumerico = Number(usuarioId)

      if (!idPedido && !usuarioIdNumerico) {
        return {
          resposta:
            'Para rastrear, informe o numero do pedido. Ex: "pedido #123".',
        }
      }

      if (idPedido) {
        const pedido = await prisma.pedido.findUnique({
          where: { id: idPedido },
        })

        if (!pedido) {
          return {
            resposta: `Nao encontrei o pedido #${idPedido}. Confira o numero e tente novamente.`,
          }
        }

        if (usuarioIdNumerico && pedido.usuarioId !== usuarioIdNumerico) {
          return {
            resposta:
              'Esse pedido nao pertence ao usuario logado. Verifique o numero informado.',
          }
        }

        return {
          resposta: montarRespostaRastreamento(pedido),
        }
      }

      const ultimoPedido = await prisma.pedido.findFirst({
        where: { usuarioId: usuarioIdNumerico },
        orderBy: { dataCompra: 'desc' },
      })

      if (!ultimoPedido) {
        return {
          resposta:
            'Voce ainda nao possui pedidos. Faça uma compra para acompanhar por aqui.',
        }
      }

      return {
        resposta: `Seu ultimo ${montarRespostaRastreamento(ultimoPedido)}`,
      }
    }

    interface GeminiResponse {
      candidates?: Array<{
        content?: {
          parts?: Array<{
            text?: string
          }>
        }
      }>
    }

    const historicoNormalizado = Array.isArray(historico) ? historico : []
    const historicoSemDuplicacao = historicoNormalizado.filter(
      (item, index, array) => {
        const isUltimaMensagem = index === array.length - 1
        const isDuplicataDaMensagemAtual =
          item?.role === 'user' && item?.content === mensagem

        return !(isUltimaMensagem && isDuplicataDaMensagemAtual)
      },
    )

    const contents = [
      ...historicoSemDuplicacao.map(
        (item: { role: string; content: string }) => ({
          role: item.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: item.content }],
        }),
      ),
      {
        role: 'user',
        parts: [{ text: mensagem }],
      },
    ]

    const response = await $fetch<GeminiResponse>(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        query: {
          key: apiKey,
        },
        body: {
          systemInstruction: {
            parts: [{ text: systemInstruction }],
          },
          contents,
          generationConfig: {
            maxOutputTokens: 200,
            temperature: 0.7,
          },
        },
      },
    )

    const conteudo =
      response.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || '')
        .join('')
        .trim() || 'Desculpe, não consegui processar sua mensagem.'

    return {
      resposta: conteudo,
    }
  } catch (erro: any) {
    console.error('Erro Gemini:', erro)

    const statusCode = erro?.response?.status || erro?.statusCode || 500

    if (statusCode === 401) {
      throw createError({
        statusCode: 401,
        message: 'Chave da Gemini invalida ou expirada.',
      })
    }

    if (statusCode === 403) {
      throw createError({
        statusCode: 403,
        message:
          'Acesso negado pela Gemini API. Verifique a chave e as permissoes do projeto.',
      })
    }

    if (statusCode === 429) {
      throw createError({
        statusCode: 429,
        message:
          'Limite de uso da Gemini API atingido. Tente novamente em instantes.',
      })
    }

    throw createError({
      statusCode,
      message: erro?.message || 'Erro ao comunicar com o servico de IA',
    })
  }
})
