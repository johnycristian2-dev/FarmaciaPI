import { prisma } from '../../utils/prisma'

export default defineEventHandler(async () => {
  const grupos = await prisma.avaliacao.groupBy({
    by: ['produtoId'],
    _avg: { rating: true },
    _count: { rating: true },
  })

  return grupos.map((g) => ({
    produtoId: g.produtoId,
    media: Math.round((g._avg.rating ?? 0) * 10) / 10,
    total: g._count.rating,
  }))
})
