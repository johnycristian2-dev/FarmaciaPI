<template>
  <div
    class="admin-page mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8"
  >
    <section
      class="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 text-white shadow-[0_28px_80px_-42px_rgba(15,23,42,0.75)]"
    >
      <div class="grid gap-6 p-6 lg:grid-cols-[1.4fr,0.9fr] lg:p-8">
        <div>
          <p
            class="text-xs font-bold uppercase tracking-[0.22em] text-cyan-200"
          >
            Controle geral
          </p>
          <h1
            class="mt-3 flex items-center gap-3 text-3xl font-black tracking-tight sm:text-4xl"
          >
            <Icon name="warehouse" size="28" />
            <span>Painel Administrativo</span>
          </h1>
          <p
            class="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base"
          >
            Aqui ficam as funções acima da operação diária: visão global da
            loja, distribuição de papéis e acesso direto aos painéis de gestão.
          </p>
        </div>

        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <NuxtLink
            to="/gerente"
            class="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 transition hover:border-cyan-300/40 hover:bg-white/10"
          >
            <p class="flex items-center gap-2 text-sm font-semibold text-white">
              <Icon name="store" size="18" />
              Operação de loja
            </p>
            <p class="mt-1 text-sm text-slate-300">
              Produtos, pedidos e validação de receitas.
            </p>
          </NuxtLink>
          <NuxtLink
            to="/pedidos"
            class="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 transition hover:border-cyan-300/40 hover:bg-white/10"
          >
            <p class="flex items-center gap-2 text-sm font-semibold text-white">
              <Icon name="package-variant" size="18" />
              Acompanhar pedidos
            </p>
            <p class="mt-1 text-sm text-slate-300">
              Visualize a experiência final que o usuário enxerga.
            </p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <article class="metric-card">
        <p class="metric-label">Usuários totais</p>
        <p class="metric-value">{{ dashboard.totalUsuarios }}</p>
        <p class="metric-detail">
          {{ dashboard.totalAdmins }} admin,
          {{ dashboard.totalGerentes }} gerente,
          {{ dashboard.totalClientes }} cliente
        </p>
      </article>
      <article class="metric-card">
        <p class="metric-label">Produtos</p>
        <p class="metric-value">{{ dashboard.totalProdutos }}</p>
        <p class="metric-detail">{{ dashboard.produtosInativos }} inativos</p>
      </article>
      <article class="metric-card">
        <p class="metric-label">Pedidos</p>
        <p class="metric-value">{{ dashboard.totalPedidos }}</p>
        <p class="metric-detail">
          {{ dashboard.pedidosPendentes }} aguardando ação
        </p>
      </article>
      <article class="metric-card">
        <p class="metric-label">Sua sessão</p>
        <p class="metric-value text-xl">{{ usuario?.name || 'Admin' }}</p>
        <p class="metric-detail">{{ usuario?.email }}</p>
      </article>
    </section>

    <section
      class="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_22px_60px_-42px_rgba(15,23,42,0.45)]"
    >
      <div
        class="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p
            class="text-xs font-bold uppercase tracking-[0.18em] text-slate-500"
          >
            Governança
          </p>
          <h2 class="mt-1 text-2xl font-black tracking-tight text-slate-950">
            Gestão de usuários e papéis
          </h2>
        </div>
        <button
          type="button"
          @click="carregarDados"
          :disabled="carregando"
          class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
        >
          <Icon :name="carregando ? 'loading' : 'information'" size="16" />
          <span>{{ carregando ? 'Atualizando...' : 'Atualizar dados' }}</span>
        </button>
      </div>

      <div
        v-if="erro"
        class="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
      >
        {{ erro }}
      </div>

      <div
        v-if="mensagem"
        class="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
      >
        {{ mensagem }}
      </div>

      <div class="mt-6 overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead>
            <tr class="border-b border-slate-200 text-left text-slate-500">
              <th class="pb-3 font-semibold">Usuário</th>
              <th class="pb-3 font-semibold">Papel</th>
              <th class="pb-3 font-semibold">Pedidos</th>
              <th class="pb-3 font-semibold">Avaliações</th>
              <th class="pb-3 font-semibold">Cadastro</th>
              <th class="pb-3 font-semibold">Ação</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in usuarios"
              :key="item.id"
              class="border-b border-slate-100 align-top"
            >
              <td class="py-4 pr-4">
                <p class="font-semibold text-slate-900">{{ item.name }}</p>
                <p class="text-slate-500">{{ item.email }}</p>
                <p v-if="item.telefone" class="text-xs text-slate-400">
                  {{ item.telefone }}
                </p>
                <p
                  v-if="usuario?.id === item.id"
                  class="mt-2 inline-flex rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600"
                >
                  Conta atual
                </p>
              </td>
              <td class="py-4 pr-4">
                <span
                  class="mb-2 inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]"
                  :class="roleBadgeClass(item.role)"
                >
                  {{ roleLabel(item.role) }}
                </span>
                <select
                  v-model="roleDraft[item.id]"
                  class="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                >
                  <option
                    v-for="roleOption in roleOptions"
                    :key="roleOption"
                    :value="roleOption"
                  >
                    {{ roleLabel(roleOption) }}
                  </option>
                </select>
              </td>
              <td class="py-4 pr-4 font-semibold text-slate-800">
                {{ item.pedidosCount }}
              </td>
              <td class="py-4 pr-4 font-semibold text-slate-800">
                {{ item.avaliacoesCount }}
              </td>
              <td class="py-4 pr-4 text-slate-500">
                {{ formatarData(item.dataCadastro) }}
              </td>
              <td class="py-4">
                <button
                  type="button"
                  @click="salvarRole(item.id)"
                  :disabled="
                    salvandoUsuario[item.id] || roleDraft[item.id] === item.role
                  "
                  class="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Icon
                    :name="
                      salvandoUsuario[item.id] ? 'loading' : 'check-circle'
                    "
                    size="16"
                  />
                  <span>{{
                    salvandoUsuario[item.id] ? 'Salvando...' : 'Salvar papel'
                  }}</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'admin',
})

type UserRole = 'CLIENTE' | 'GERENTE' | 'ADMIN'

interface AdminDashboard {
  totalUsuarios: number
  totalAdmins: number
  totalGerentes: number
  totalClientes: number
  totalProdutos: number
  produtosInativos: number
  totalPedidos: number
  pedidosPendentes: number
}

interface AdminUser {
  id: number
  name: string
  email: string
  role: UserRole
  telefone: string | null
  dataCadastro: string
  pedidosCount: number
  avaliacoesCount: number
}

import { useAuth } from '~/composables/useAuth'

const { authHeaders, usuario } = useAuth()

const dashboard = ref<AdminDashboard>({
  totalUsuarios: 0,
  totalAdmins: 0,
  totalGerentes: 0,
  totalClientes: 0,
  totalProdutos: 0,
  produtosInativos: 0,
  totalPedidos: 0,
  pedidosPendentes: 0,
})
const usuarios = ref<AdminUser[]>([])
const roleDraft = ref<Record<number, UserRole>>({})
const salvandoUsuario = ref<Record<number, boolean>>({})
const carregando = ref(false)
const erro = ref('')
const mensagem = ref('')
const roleOptions: UserRole[] = ['CLIENTE', 'GERENTE', 'ADMIN']

const formatarData = (value: string) =>
  new Date(value).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })

const roleLabel = (role: UserRole) => {
  const labels: Record<UserRole, string> = {
    CLIENTE: 'Cliente',
    GERENTE: 'Gerente',
    ADMIN: 'Admin',
  }

  return labels[role]
}

const roleBadgeClass = (role: UserRole) => {
  const styles: Record<UserRole, string> = {
    CLIENTE: 'bg-slate-100 text-slate-700',
    GERENTE: 'bg-amber-100 text-amber-800',
    ADMIN: 'bg-cyan-100 text-cyan-800',
  }

  return styles[role]
}

const carregarDados = async () => {
  carregando.value = true
  erro.value = ''

  try {
    const headers = authHeaders.value as Record<string, string>
    const [dashboardData, usersData] = await Promise.all([
      $fetch<AdminDashboard>('/api/admin/dashboard', { headers }),
      $fetch<AdminUser[]>('/api/admin/users', { headers }),
    ])

    dashboard.value = dashboardData
    usuarios.value = usersData
    roleDraft.value = usersData.reduce(
      (acc: Record<number, UserRole>, item) => {
        acc[item.id] = item.role
        return acc
      },
      {},
    )
  } catch (error: any) {
    erro.value =
      error?.data?.message || 'Erro ao carregar dados administrativos.'
  } finally {
    carregando.value = false
  }
}

const salvarRole = async (usuarioId: number) => {
  mensagem.value = ''
  erro.value = ''
  salvandoUsuario.value[usuarioId] = true

  try {
    const headers = authHeaders.value as Record<string, string>
    const atualizado = await $fetch<AdminUser>(
      `/api/admin/users/${usuarioId}`,
      {
        method: 'PATCH',
        headers,
        body: {
          role: roleDraft.value[usuarioId],
        },
      },
    )

    const index = usuarios.value.findIndex((item) => item.id === usuarioId)
    if (index >= 0) {
      usuarios.value[index] = atualizado
      roleDraft.value[usuarioId] = atualizado.role
    }

    dashboard.value = await $fetch<AdminDashboard>('/api/admin/dashboard', {
      headers,
    })
    mensagem.value = 'Papel atualizado com sucesso.'
  } catch (error: any) {
    erro.value = error?.data?.message || 'Erro ao salvar o papel do usuário.'
  } finally {
    salvandoUsuario.value[usuarioId] = false
  }
}

onMounted(carregarDados)
</script>

<style scoped>
.admin-page {
  animation: adminReveal 0.52s ease both;
}

.metric-card {
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 1.5rem;
  background:
    radial-gradient(
      circle at top right,
      rgba(34, 211, 238, 0.12),
      transparent 38%
    ),
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98),
      rgba(248, 250, 252, 0.96)
    );
  box-shadow: 0 22px 56px -42px rgba(15, 23, 42, 0.45);
  padding: 1.35rem;
}

.metric-label {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #64748b;
}

.metric-value {
  margin-top: 0.55rem;
  font-size: 2rem;
  font-weight: 900;
  color: #020617;
}

.metric-detail {
  margin-top: 0.45rem;
  font-size: 0.95rem;
  color: #475569;
}

@keyframes adminReveal {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
