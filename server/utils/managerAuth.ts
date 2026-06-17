import bcrypt from 'bcryptjs'
import { prisma } from './prisma'

export const USER_ROLES = {
  CLIENTE: 'CLIENTE',
  GERENTE: 'GERENTE',
  ADMIN: 'ADMIN',
} as const

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES]

const ROLE_LEVEL: Record<UserRole, number> = {
  CLIENTE: 0,
  GERENTE: 1,
  ADMIN: 2,
}

const normalizeRole = (role: unknown): UserRole => {
  const roleValue = String(role || USER_ROLES.CLIENTE).toUpperCase()

  if (roleValue === USER_ROLES.ADMIN) return USER_ROLES.ADMIN
  if (roleValue === USER_ROLES.GERENTE) return USER_ROLES.GERENTE

  return USER_ROLES.CLIENTE
}

const normalizeEmail = (email: unknown) =>
  String(email || '')
    .trim()
    .toLowerCase()

const SYSTEM_USERS = [
  {
    name: process.env.ADMIN_NAME || 'Administrador',
    email: normalizeEmail(process.env.ADMIN_EMAIL || 'admin@teste.com'),
    senha: String(process.env.ADMIN_PASSWORD || '123johny'),
    role: USER_ROLES.ADMIN,
  },
  {
    name: process.env.MANAGER_NAME || 'Johny',
    email: normalizeEmail(
      process.env.MANAGER_EMAIL || 'johnycristian2@gmail.com',
    ),
    senha: String(process.env.MANAGER_PASSWORD || '123johny'),
    role: USER_ROLES.GERENTE,
  },
].filter((user) => user.email)

export const ADMIN_EMAIL =
  SYSTEM_USERS.find((user) => user.role === USER_ROLES.ADMIN)?.email || ''
export const MANAGER_EMAIL =
  SYSTEM_USERS.find((user) => user.role === USER_ROLES.GERENTE)?.email || ''

export const isReservedAuthEmail = (email: unknown) => {
  const emailNormalizado = normalizeEmail(email)
  return SYSTEM_USERS.some((user) => user.email === emailNormalizado)
}

export const ensurePrivilegedAccounts = async () => {
  for (const user of SYSTEM_USERS) {
    const senhaHash = await bcrypt.hash(user.senha, 10)

    await prisma.usuario.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        senha: senhaHash,
        role: user.role,
      },
      create: {
        name: user.name,
        email: user.email,
        senha: senhaHash,
        role: user.role,
      },
    })
  }
}

export const getAuthenticatedUser = async (event: any) => {
  const emailHeader = normalizeEmail(getHeader(event, 'x-user-email'))

  if (!emailHeader) {
    throw createError({ statusCode: 401, message: 'Usuário não autenticado.' })
  }

  const usuario = await prisma.usuario.findUnique({
    where: { email: emailHeader },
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
    throw createError({ statusCode: 401, message: 'Usuário não autenticado.' })
  }

  return {
    ...usuario,
    role: normalizeRole(usuario.role),
  }
}

export const assertRole = async (event: any, requiredRole: UserRole) => {
  const usuario = await getAuthenticatedUser(event)

  if (ROLE_LEVEL[usuario.role] < ROLE_LEVEL[requiredRole]) {
    throw createError({
      statusCode: 403,
      message:
        requiredRole === USER_ROLES.ADMIN
          ? 'Acesso permitido apenas para administradores.'
          : 'Acesso permitido apenas para gerente ou administrador.',
    })
  }

  return usuario
}

export const assertManager = async (event: any) =>
  assertRole(event, USER_ROLES.GERENTE)

export const assertAdmin = async (event: any) =>
  assertRole(event, USER_ROLES.ADMIN)
