import bcrypt from 'bcryptjs'
import { prisma } from '../../utils/prisma'
import { isReservedAuthEmail, USER_ROLES } from '../../utils/managerAuth'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { name, email, senha, telefone } = body
  const emailNormalizado = String(email || '')
    .toLowerCase()
    .trim()

  if (!name || !email || !senha) {
    throw createError({
      statusCode: 400,
      message: 'Nome, email e senha são obrigatórios',
    })
  }

  if (isReservedAuthEmail(emailNormalizado)) {
    throw createError({
      statusCode: 403,
      message: 'Este email é reservado para um perfil administrativo.',
    })
  }

  const existe = await prisma.usuario.findFirst({
    where: {
      email: {
        equals: emailNormalizado,
        mode: 'insensitive',
      },
    },
  })
  if (existe) {
    throw createError({ statusCode: 409, message: 'Email já cadastrado' })
  }

  const senhaHash = await bcrypt.hash(senha, 10)

  let usuario: any
  try {
    usuario = await prisma.usuario.create({
      data: {
        name,
        email: emailNormalizado,
        senha: senhaHash,
        telefone: telefone || null,
        role: USER_ROLES.CLIENTE,
      },
    })
  } catch {
    usuario = await prisma.usuario.create({
      data: {
        name,
        email: emailNormalizado,
        senha: senhaHash,
        telefone: telefone || null,
      },
    })
  }

  const { senha: _, ...usuarioSemSenha } = usuario
  return usuarioSemSenha
})
