import { prisma } from '../../utils/prisma'
import { assertAdmin, USER_ROLES } from '../../utils/managerAuth'

export default defineEventHandler(async (event) => {
  await assertAdmin(event)

  const [
    totalUsuarios,
    totalAdmins,
    totalGerentes,
    totalClientes,
    totalProdutos,
    produtosInativos,
    totalPedidos,
    pedidosPendentes,
  ] = await Promise.all([
    prisma.usuario.count(),
    prisma.usuario.count({ where: { role: USER_ROLES.ADMIN } }),
    prisma.usuario.count({ where: { role: USER_ROLES.GERENTE } }),
    prisma.usuario.count({ where: { role: USER_ROLES.CLIENTE } }),
    prisma.produto.count(),
    prisma.produto.count({ where: { ativo: false } }),
    prisma.pedido.count(),
    prisma.pedido.count({
      where: {
        status: {
          in: ['confirmado', 'processando'],
        },
      },
    }),
  ])

  return {
    totalUsuarios,
    totalAdmins,
    totalGerentes,
    totalClientes,
    totalProdutos,
    produtosInativos,
    totalPedidos,
    pedidosPendentes,
  }
})
