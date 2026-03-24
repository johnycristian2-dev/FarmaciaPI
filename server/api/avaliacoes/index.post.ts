import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { produtoId, usuarioId, nomeUsuario, rating, titulo, comentario } = body

  if (!produtoId || !usuarioId || !rating) {
    throw createError({
      statusCode: 400,
      message: 'Dados da avaliação incompletos',
    })
  }

  const avaliacao = await prisma.avaliacao.create({
    data: {
      produtoId: Number(produtoId),
      usuarioId: Number(usuarioId),
      nomeUsuario: nomeUsuario || 'Usuário',
      rating: Number(rating),
      titulo: titulo || null,
      comentario: comentario || null,
    },
  })

  return avaliacao
})
