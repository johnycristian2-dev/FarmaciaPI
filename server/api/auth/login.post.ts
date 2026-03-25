import bcrypt from 'bcryptjs'
import { prisma } from '../../utils/prisma'
import { MANAGER_EMAIL } from '../../utils/managerAuth'

const MANAGER_NAME = 'Johny'
const MANAGER_PASSWORD = '123johny'

const garantirContaGerente = async () => {
  const senhaHash = await bcrypt.hash(MANAGER_PASSWORD, 10)
  const dadosComRole = {
    name: MANAGER_NAME,
    senha: senhaHash,
    role: 'GERENTE',
  } as any

  try {
    await prisma.usuario.upsert({
      where: { email: MANAGER_EMAIL },
      update: dadosComRole,
      create: {
        email: MANAGER_EMAIL,
        ...(dadosComRole as any),
      },
    })
  } catch {
    await prisma.usuario.upsert({
      where: { email: MANAGER_EMAIL },
      update: {
        name: MANAGER_NAME,
        senha: senhaHash,
      },
      create: {
        name: MANAGER_NAME,
        email: MANAGER_EMAIL,
        senha: senhaHash,
      },
    })
  }
}

export default defineEventHandler(async (event) => {
  await garantirContaGerente()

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
