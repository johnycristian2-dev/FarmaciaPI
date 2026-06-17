import { assertManager } from '../../utils/managerAuth'
import { prisma } from '../../utils/prisma'
import {
  resolveProductImage,
  resolveProductImages,
} from '../../../app/utils/produtoImagem'

export default defineEventHandler(async (event) => {
  await assertManager(event)

  const body = await readBody(event)

  const nome = String(body?.nome || '').trim()
  const descricao = String(body?.descricao || '').trim()
  const categoria = String(body?.categoria || '').trim()
  const imagens = resolveProductImages({
    imagens: body?.imagens,
    imagem: body?.imagem,
    nome,
    categoria,
  })
  const imagem = resolveProductImage({ imagens, nome, categoria })

  if (!nome || !descricao || !categoria) {
    throw createError({
      statusCode: 400,
      message: 'Nome, descrição e categoria são obrigatórios.',
    })
  }

  const dataBase = {
    nome,
    descricao,
    categoria,
    imagem,
    preco: Number(body?.preco || 0),
    frete: Number(body?.frete || 0),
    estoque: Number(body?.estoque || 0),
    vendas: Number(body?.vendas || 0),
    rating: Number(body?.rating || 0),
    recomendacoes: Number(body?.recomendacoes || 0),
    exigeReceita: body?.exigeReceita === true || body?.exigeReceita === 'true',
    ativo: body?.ativo !== false,
  }

  let produto: any
  try {
    produto = await (prisma as any).produto.create({
      data: {
        ...dataBase,
        imagens,
      },
    })
  } catch {
    produto = await (prisma as any).produto.create({
      data: dataBase,
    })
  }

  if (!Array.isArray(produto.imagens)) {
    produto.imagens = [produto.imagem]
  }

  return produto
})
