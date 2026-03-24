import bcrypt from 'bcryptjs'
import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, senha } = body

  if (!email || !senha) {
    throw createError({
      statusCode: 400,
      message: 'Email e senha são obrigatórios',
    })
  }

  const usuario = await prisma.usuario.findUnique({ where: { email } })
  if (!usuario) {
    throw createError({ statusCode: 401, message: 'Email ou senha inválidos' })
  }

  const senhaValida = await bcrypt.compare(senha, usuario.senha)
  if (!senhaValida) {
    throw createError({ statusCode: 401, message: 'Email ou senha inválidos' })
  }

  const { senha: _, ...usuarioSemSenha } = usuario
  return usuarioSemSenha
})
