import { prisma } from '../../utils/prisma'
import { assertAdmin, USER_ROLES } from '../../utils/managerAuth'

const roleWeight: Record<string, number> = {
  [USER_ROLES.ADMIN]: 0,
  [USER_ROLES.GERENTE]: 1,
  [USER_ROLES.CLIENTE]: 2,
}

export default defineEventHandler(async (event) => {
  await assertAdmin(event)

  const usuarios = await prisma.usuario.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      telefone: true,
      dataCadastro: true,
      _count: {
        select: {
          pedidos: true,
          avaliacoes: true,
        },
      },
    },
  })

  return usuarios
    .map((usuario) => ({
      id: usuario.id,
      name: usuario.name,
      email: usuario.email,
      role: String(usuario.role || USER_ROLES.CLIENTE).toUpperCase(),
      telefone: usuario.telefone,
      dataCadastro: usuario.dataCadastro,
      pedidosCount: usuario._count.pedidos,
      avaliacoesCount: usuario._count.avaliacoes,
    }))
    .sort((a, b) => {
      const roleDiff = (roleWeight[a.role] ?? 99) - (roleWeight[b.role] ?? 99)
      if (roleDiff !== 0) return roleDiff
      return a.name.localeCompare(b.name, 'pt-BR')
    })
})
