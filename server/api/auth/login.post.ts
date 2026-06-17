import bcrypt from 'bcryptjs'
import { prisma } from '../../utils/prisma'
import { ensurePrivilegedAccounts } from '../../utils/managerAuth'

export default defineEventHandler(async (event) => {
  await ensurePrivilegedAccounts()

  const body = await readBody(event)
  const { email, senha } = body
  const emailNormalizado = String(email || '')
    .trim()
    .toLowerCase()
  const senhaInformada = String(senha || '')

  if (!email || !senha) {
    throw createError({
      statusCode: 400,
      message: 'Email e senha são obrigatórios',
    })
  }

  const usuario = await prisma.usuario.findFirst({
    where: {
      email: {
        equals: emailNormalizado,
        mode: 'insensitive',
      },
    },
  })
  if (!usuario) {
    throw createError({ statusCode: 401, message: 'Email ou senha inválidos' })
  }

  const senhaValida = await bcrypt.compare(senhaInformada, usuario.senha)
  if (!senhaValida) {
    throw createError({ statusCode: 401, message: 'Email ou senha inválidos' })
  }

  const { senha: _, ...usuarioSemSenha } = usuario
  return usuarioSemSenha
})
