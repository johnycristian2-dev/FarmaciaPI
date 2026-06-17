import {
  ADMIN_EMAIL,
  assertAdmin,
  isReservedAuthEmail,
  USER_ROLES,
} from '../../../utils/managerAuth'
import { prisma } from '../../../utils/prisma'

const allowedRoles = [USER_ROLES.CLIENTE, USER_ROLES.GERENTE, USER_ROLES.ADMIN]

export default defineEventHandler(async (event) => {
  await assertAdmin(event)

  const usuarioId = Number(getRouterParam(event, 'id'))
  const body = await readBody(event)
  const nextRole = String(body?.role || '').toUpperCase()

  if (!usuarioId) {
    throw createError({ statusCode: 400, message: 'Usuário inválido.' })
  }

  if (!allowedRoles.includes(nextRole as (typeof allowedRoles)[number])) {
    throw createError({ statusCode: 400, message: 'Role inválida.' })
  }

  const usuario = await prisma.usuario.findUnique({
    where: { id: usuarioId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      telefone: true,
      dataCadastro: true,
    },
  })

  if (!usuario) {
    throw createError({ statusCode: 404, message: 'Usuário não encontrado.' })
  }

  if (usuario.email === ADMIN_EMAIL && nextRole !== USER_ROLES.ADMIN) {
    throw createError({
      statusCode: 400,
      message: 'A conta padrão de admin deve permanecer como ADMIN.',
    })
  }

  if (
    String(usuario.role || USER_ROLES.CLIENTE).toUpperCase() ===
      USER_ROLES.ADMIN &&
    nextRole !== USER_ROLES.ADMIN
  ) {
    const totalAdmins = await prisma.usuario.count({
      where: { role: USER_ROLES.ADMIN },
    })

    if (totalAdmins <= 1) {
      throw createError({
        statusCode: 400,
        message: 'Não é possível remover o último administrador.',
      })
    }
  }

  if (isReservedAuthEmail(usuario.email) && usuario.email !== ADMIN_EMAIL) {
    const roleAtual = String(usuario.role || USER_ROLES.CLIENTE).toUpperCase()
    if (roleAtual !== nextRole) {
      throw createError({
        statusCode: 400,
        message: 'As contas padrão do sistema mantêm papel fixo.',
      })
    }
  }

  const atualizado = await prisma.usuario.update({
    where: { id: usuarioId },
    data: { role: nextRole },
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

  return {
    id: atualizado.id,
    name: atualizado.name,
    email: atualizado.email,
    role: String(atualizado.role || USER_ROLES.CLIENTE).toUpperCase(),
    telefone: atualizado.telefone,
    dataCadastro: atualizado.dataCadastro,
    pedidosCount: atualizado._count.pedidos,
    avaliacoesCount: atualizado._count.avaliacoes,
  }
})
