import { prisma } from './prisma'

export const MANAGER_EMAIL = 'johnycristian2@gmail.com'

export const assertManager = async (event: any) => {
  const emailHeader = String(getHeader(event, 'x-user-email') || '')
    .toLowerCase()
    .trim()

  if (!emailHeader) {
    throw createError({ statusCode: 401, message: 'Usuário não autenticado.' })
  }

  const usuario = await prisma.usuario.findUnique({
    where: { email: emailHeader },
    select: { email: true },
  })

  if (!usuario || usuario.email !== MANAGER_EMAIL) {
    throw createError({
      statusCode: 403,
      message: 'Acesso permitido apenas para gerente.',
    })
  }
}
