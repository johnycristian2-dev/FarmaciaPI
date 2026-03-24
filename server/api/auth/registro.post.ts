import bcrypt from 'bcryptjs'
import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { name, email, senha, telefone } = body

  if (!name || !email || !senha) {
    throw createError({
      statusCode: 400,
      message: 'Nome, email e senha são obrigatórios',
    })
  }

  const existe = await prisma.usuario.findUnique({ where: { email } })
  if (existe) {
    throw createError({ statusCode: 409, message: 'Email já cadastrado' })
  }

  const senhaHash = await bcrypt.hash(senha, 10)

  const usuario = await prisma.usuario.create({
    data: { name, email, senha: senhaHash, telefone: telefone || null },
  })

  const { senha: _, ...usuarioSemSenha } = usuario
  return usuarioSemSenha
})
