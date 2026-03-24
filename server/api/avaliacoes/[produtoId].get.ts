import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const produtoId = Number(getRouterParam(event, 'produtoId'))

  if (!produtoId) {
    throw createError({ statusCode: 400, message: 'produtoId inválido' })
  }

  const avaliacoes = await prisma.avaliacao.findMany({
    where: { produtoId },
    orderBy: { data: 'desc' },
  })

  return avaliacoes
})
