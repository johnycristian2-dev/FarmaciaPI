<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-4xl font-bold text-pastel-900 mb-8">Meus pedidos</h1>

    <div v-if="usuario">
      <div v-if="pedidosUsuario.length > 0" class="space-y-6">
        <div
          v-for="pedido in pedidosUsuario"
          :key="pedido.id"
          class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
        >
          <div class="bg-gradient-to-r from-pastel-200 to-pastel-300 p-6">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p class="text-sm text-pastel-700">Número do Pedido</p>
                <p class="text-2xl font-bold text-pastel-900">
                  #{{ pedido.id }}
                </p>
              </div>
              <div>
                <p class="text-sm text-pastel-700">Data</p>
                <p class="font-semibold text-pastel-900">
                  {{ formatarData(new Date(pedido.dataCompra)) }}
                </p>
              </div>
              <div>
                <p class="text-sm text-pastel-700">Status</p>
                <p class="font-semibold">
                  <span
                    v-if="pedido.status === 'confirmado'"
                    class="text-blue-600"
                    >Confirmado</span
                  >
                  <span
                    v-else-if="pedido.status === 'processando'"
                    class="text-yellow-600"
                    >Processando</span
                  >
                  <span
                    v-else-if="pedido.status === 'enviado'"
                    class="text-purple-600"
                    >Enviado</span
                  >
                  <span
                    v-else-if="pedido.status === 'entregue'"
                    class="text-green-600"
                    >Entregue</span
                  >
                </p>
              </div>
              <div>
                <p class="text-sm text-pastel-700">Total</p>
                <p class="text-2xl font-bold text-pastel-600">
                  {{ formatarMoeda(pedido.total) }}
                </p>
              </div>
            </div>
          </div>

          <div class="p-6">
            <div
              v-if="
                pedido.receitaStatus && pedido.receitaStatus !== 'nao_aplicavel'
              "
              class="mb-4 rounded-lg border p-4 text-sm"
              :class="receitaStatusClass(pedido.receitaStatus)"
            >
              <p class="font-semibold">
                Receita médica: {{ receitaStatusLabel(pedido.receitaStatus) }}
              </p>
              <p class="mt-1 opacity-90">
                {{ receitaStatusMensagem(pedido.receitaStatus) }}
              </p>
              <a
                v-if="pedido.receitaArquivoUrl"
                :href="pedido.receitaArquivoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-2 inline-block font-semibold underline underline-offset-2"
              >
                Ver receita enviada
              </a>
            </div>

            <!-- Itens -->
            <h4 class="font-bold text-pastel-900 mb-3">Itens do Pedido:</h4>
            <div class="space-y-2 mb-4">
              <div
                v-for="item in pedido.itens"
                :key="item.id"
                class="flex justify-between text-sm text-pastel-700 bg-pastel-50 p-2 rounded"
              >
                <span>{{ item.nome }} x{{ item.quantidade }}</span>
                <span class="font-semibold">{{
                  formatarMoeda(item.preco * item.quantidade)
                }}</span>
              </div>
            </div>

            <!-- Endereço de Entrega -->
            <div class="bg-pastel-50 p-4 rounded-lg mb-4">
              <p class="font-semibold text-pastel-900 mb-2">
                Endereço de entrega:
              </p>
              <p class="text-sm text-pastel-700">
                {{ pedido.cliente.endereco }}, {{ pedido.cliente.numero }}
              </p>
              <p class="text-sm text-pastel-700">
                {{ pedido.cliente.cidade }}, {{ pedido.cliente.estado }}
              </p>
            </div>

            <!-- Resumo Financeiro -->
            <div class="bg-pastel-100 p-4 rounded-lg space-y-1 text-sm mb-4">
              <div class="flex justify-between">
                <span>Subtotal:</span>
                <span class="text-pastel-800">{{
                  formatarMoeda(pedido.subtotal)
                }}</span>
              </div>
              <div class="flex justify-between">
                <span>Frete:</span>
                <span class="text-pastel-800">{{
                  formatarMoeda(pedido.frete)
                }}</span>
              </div>
              <div
                v-if="pedido.desconto > 0"
                class="flex justify-between text-green-600"
              >
                <span>Desconto:</span>
                <span>-{{ formatarMoeda(pedido.desconto) }}</span>
              </div>
              <div
                class="border-t border-pastel-300 pt-1 mt-1 font-bold flex justify-between"
              >
                <span>Total:</span>
                <span class="text-pastel-600">{{
                  formatarMoeda(pedido.total)
                }}</span>
              </div>
            </div>

            <!-- Timeline de Status -->
            <div class="mb-4">
              <p class="font-bold text-pastel-900 mb-3">
                Acompanhamento do pedido:
              </p>
              <div class="relative flex items-center justify-between">
                <!-- Linha de fundo -->
                <div
                  class="absolute left-0 right-0 top-4 h-1 bg-pastel-200 z-0"
                ></div>
                <!-- Linha de progresso -->
                <div
                  class="absolute left-0 top-4 h-1 bg-pastel-500 z-0 transition-all duration-500"
                  :style="{ width: progressoStatus(pedido.status) }"
                ></div>

                <div
                  v-for="etapa in etapasStatus"
                  :key="etapa.valor"
                  class="relative z-10 flex flex-col items-center gap-1 flex-1"
                >
                  <div
                    class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                    :class="
                      etapaAtingida(pedido.status, etapa.valor)
                        ? 'bg-pastel-500 text-white shadow-md'
                        : 'bg-pastel-100 text-pastel-400'
                    "
                  >
                    {{ etapa.icone }}
                  </div>
                  <span
                    class="text-xs text-center leading-tight"
                    :class="
                      etapaAtingida(pedido.status, etapa.valor)
                        ? 'text-pastel-800 font-semibold'
                        : 'text-pastel-400'
                    "
                  >
                    {{ etapa.rotulo }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Botões de ação -->
            <div class="flex gap-2">
              <NuxtLink
                :to="`/pedido/${pedido.id}`"
                class="flex-1 flex items-center justify-center gap-2 bg-pastel-500 hover:bg-pastel-600 text-white font-semibold py-2 rounded-lg transition text-sm"
              >
                Ver / Imprimir
              </NuxtLink>
              <button
                v-if="pedido.codigoRastreamento"
                @click="
                  mostraRastreamento =
                    mostraRastreamento === pedido.id ? null : pedido.id
                "
                class="flex-1 flex items-center justify-center gap-2 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-semibold py-2 rounded-lg transition text-sm"
              >
                {{ mostraRastreamento === pedido.id ? 'Ocultar' : 'Rastrear' }}
              </button>
            </div>

            <!-- Atualização de status -->
            <div
              v-if="isGerente"
              class="mt-3 bg-pastel-50 p-3 rounded-lg border border-pastel-200"
            >
              <p class="text-xs text-pastel-700 mb-2 font-semibold">
                Atualizar status do pedido
              </p>
              <div class="flex gap-2">
                <select
                  v-model="statusDraft[pedido.id]"
                  class="flex-1 px-3 py-2 rounded-lg border border-pastel-300 text-sm text-pastel-900 bg-white"
                >
                  <option value="confirmado">Confirmado</option>
                  <option value="processando">Processando</option>
                  <option value="enviado">Enviado</option>
                  <option value="entregue">Entregue</option>
                  <option value="cancelado">Cancelado</option>
                </select>
                <button
                  @click="atualizarStatusPedido(pedido.id)"
                  :disabled="statusAtualizando[pedido.id]"
                  class="px-3 py-2 rounded-lg text-sm font-semibold bg-pastel-600 hover:bg-pastel-700 disabled:opacity-50 text-white transition"
                >
                  {{ statusAtualizando[pedido.id] ? '...' : 'Salvar' }}
                </button>
              </div>
            </div>

            <!-- Rastreamento -->
            <div
              v-if="
                mostraRastreamento === pedido.id && pedido.codigoRastreamento
              "
              class="mt-3 bg-blue-50 p-4 rounded-lg"
            >
              <p class="text-sm text-blue-700">
                Código:
                <span class="font-mono font-semibold">{{
                  pedido.codigoRastreamento
                }}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Sem Pedidos -->
      <div v-else class="text-center py-16">
        <h2 class="text-2xl font-bold text-pastel-700 mb-2">
          Nenhum pedido realizado
        </h2>
        <p class="text-pastel-600 mb-6">
          Comece a fazer suas compras agora mesmo!
        </p>
        <NuxtLink
          to="/"
          class="inline-block bg-gradient-to-r from-pastel-500 to-pastel-600 text-white font-bold py-3 px-8 rounded-lg hover:from-pastel-600 hover:to-pastel-700 transition"
        >
          Ver Catálogo
        </NuxtLink>
      </div>
    </div>

    <!-- Não Autenticado -->
    <div v-else class="text-center py-16">
      <h1 class="text-3xl font-bold text-pastel-700 mb-2">Acesso Restrito</h1>
      <p class="text-pastel-600 mb-6">Faça login para ver seus pedidos.</p>
      <NuxtLink
        to="/login"
        class="inline-block bg-gradient-to-r from-pastel-500 to-pastel-600 text-white font-bold py-3 px-8 rounded-lg hover:from-pastel-600 hover:to-pastel-700 transition"
      >
        Fazer Login
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { formatarMoeda, formatarData } from '~/utils/formatters'

const { usuario } = useAuth()
const { isGerente, authHeaders } = useAuth()
const mostraRastreamento = ref<number | null>(null)
const pedidosUsuario = ref<any[]>([])
const carregando = ref(false)
const statusDraft = ref<Record<number, string>>({})
const statusAtualizando = ref<Record<number, boolean>>({})

const carregarPedidos = async () => {
  if (!usuario.value?.id) return
  carregando.value = true
  try {
    pedidosUsuario.value = await $fetch<any[]>(
      `/api/pedidos?usuarioId=${usuario.value.id}`,
    )
    statusDraft.value = pedidosUsuario.value.reduce(
      (acc: Record<number, string>, pedido: any) => {
        acc[pedido.id] = pedido.status
        return acc
      },
      {},
    )
  } catch {
    pedidosUsuario.value = []
  } finally {
    carregando.value = false
  }
}

onMounted(carregarPedidos)
watch(() => usuario.value?.id, carregarPedidos)

const etapasStatus = [
  { valor: 'confirmado', rotulo: 'Confirmado', icone: '1' },
  { valor: 'processando', rotulo: 'Processando', icone: '2' },
  { valor: 'enviado', rotulo: 'Enviado', icone: '3' },
  { valor: 'entregue', rotulo: 'Entregue', icone: '4' },
]

const ordemStatus: Record<string, number> = {
  confirmado: 0,
  processando: 1,
  enviado: 2,
  entregue: 3,
}

const etapaAtingida = (statusAtual: string, statusEtapa: string) => {
  return (ordemStatus[statusAtual] ?? 0) >= (ordemStatus[statusEtapa] ?? 0)
}

const progressoStatus = (status: string) => {
  const indice = ordemStatus[status] ?? 0
  return `${(indice / 3) * 100}%`
}

const receitaStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    pendente: 'Pendente',
    aprovada: 'Aprovada',
    rejeitada: 'Rejeitada',
  }

  return labels[status] || status || 'Pendente'
}

const receitaStatusMensagem = (status: string) => {
  const mensagens: Record<string, string> = {
    pendente:
      'A equipe gerente ainda precisa validar a receita antes do pedido avançar.',
    aprovada:
      'Receita validada pela gerencia. O pedido pode seguir normalmente.',
    rejeitada:
      'A receita foi reprovada. Entre em contato com a loja ou envie uma nova receita.',
  }

  return mensagens[status] || ''
}

const receitaStatusClass = (status: string) => {
  const classes: Record<string, string> = {
    pendente: 'border-amber-200 bg-amber-50 text-amber-900',
    aprovada: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    rejeitada: 'border-red-200 bg-red-50 text-red-900',
  }

  return classes[status] || 'border-slate-200 bg-slate-50 text-slate-900'
}

const atualizarStatusPedido = async (pedidoId: number) => {
  const novoStatus = statusDraft.value[pedidoId]
  if (!novoStatus) return

  statusAtualizando.value[pedidoId] = true
  try {
    const atualizado = await $fetch<any>(`/api/pedidos/${pedidoId}`, {
      method: 'PATCH',
      headers: authHeaders.value as Record<string, string>,
      body: { status: novoStatus },
    })

    const idx = pedidosUsuario.value.findIndex((p) => p.id === pedidoId)
    if (idx >= 0) {
      pedidosUsuario.value[idx] = {
        ...pedidosUsuario.value[idx],
        status: atualizado.status,
      }
      statusDraft.value[pedidoId] = atualizado.status
    }
  } catch (e: any) {
    alert(e?.data?.message || 'Erro ao atualizar status do pedido')
  } finally {
    statusAtualizando.value[pedidoId] = false
  }
}
</script>
