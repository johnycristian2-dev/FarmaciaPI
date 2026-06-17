import { assertManager } from '../../utils/managerAuth'
import { prisma } from '../../utils/prisma'
import {
  resolveProductImage,
  resolveProductImages,
} from '../../../app/utils/produtoImagem'

export default defineEventHandler(async (event) => {
  await assertManager(event)

  const id = Number(getRouterParam(event, 'id'))
  if (!id) {
    throw createError({ statusCode: 400, message: 'ID inválido.' })
  }

  const body = await readBody(event)

  const produtoAtual = await (prisma as any).produto.findUnique({
    where: { id },
  })

  if (!produtoAtual) {
    throw createError({ statusCode: 404, message: 'Produto não encontrado.' })
  }

  const nomeAtualizado =
    body?.nome !== undefined ? String(body.nome).trim() : undefined
  const categoriaAtualizada =
    body?.categoria !== undefined ? String(body.categoria).trim() : undefined

  const atualizaImagens =
    body?.imagens !== undefined || body?.imagem !== undefined

  const imagensAtualizadas = atualizaImagens
    ? resolveProductImages({
        imagens: body?.imagens,
        imagem: body?.imagem,
        nome: nomeAtualizado ?? produtoAtual.nome,
        categoria: categoriaAtualizada ?? produtoAtual.categoria,
      })
    : undefined

  const dataBase = {
    nome: nomeAtualizado,
    descricao:
      body?.descricao !== undefined ? String(body.descricao).trim() : undefined,
    categoria: categoriaAtualizada,
    imagem: imagensAtualizadas
      ? resolveProductImage({ imagens: imagensAtualizadas })
      : undefined,
    preco: body?.preco !== undefined ? Number(body.preco) : undefined,
    frete: body?.frete !== undefined ? Number(body.frete) : undefined,
    estoque: body?.estoque !== undefined ? Number(body.estoque) : undefined,
    vendas: body?.vendas !== undefined ? Number(body.vendas) : undefined,
    rating: body?.rating !== undefined ? Number(body.rating) : undefined,
    recomendacoes:
      body?.recomendacoes !== undefined
        ? Number(body.recomendacoes)
        : undefined,
    exigeReceita:
      body?.exigeReceita !== undefined
        ? body.exigeReceita === true || body.exigeReceita === 'true'
        : undefined,
    ativo: body?.ativo !== undefined ? Boolean(body.ativo) : undefined,
  }

  let produto: any
  try {
    produto = await (prisma as any).produto.update({
      where: { id },
      data: {
        ...dataBase,
        imagens: imagensAtualizadas,
      },
    })
  } catch {
    produto = await (prisma as any).produto.update({
      where: { id },
      data: dataBase,
    })
  }

  if (!Array.isArray(produto.imagens)) {
    produto.imagens = [produto.imagem]
  }

  return produto
})
