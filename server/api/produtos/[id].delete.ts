import { assertManager } from '../../utils/managerAuth'
import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  await assertManager(event)

  const id = Number(getRouterParam(event, 'id'))
  if (!id) {
    throw createError({ statusCode: 400, message: 'ID inválido.' })
  }

  await (prisma as any).produto.update({
    where: { id },
    data: { ativo: false },
  })

  return { ok: true }
})
