<template>
  <div>
    <!-- Barra de ações (oculta na impressão) -->
    <div
      class="no-print bg-white border-b border-pastel-200 px-6 py-4 flex items-center justify-between"
    >
      <button
        @click="() => router.back()"
        class="flex items-center gap-2 text-pastel-700 hover:text-pastel-900 font-semibold transition"
      >
        ← Voltar
      </button>
      <div class="flex gap-3">
        <button
          @click="imprimirRelatorio"
          class="flex items-center gap-2 px-5 py-2 bg-pastel-500 hover:bg-pastel-600 text-white font-bold rounded-lg transition"
        >
          Imprimir
        </button>
      </div>
    </div>

    <!-- Relatório -->
    <div
      v-if="pedido"
      id="relatorio"
      class="max-w-3xl mx-auto px-6 py-10 bg-white"
    >
      <!-- Cabeçalho -->
      <div
        class="flex items-start justify-between mb-8 pb-6 border-b-2 border-gray-200"
      >
        <div>
          <div class="flex items-center gap-3 mb-2">
            <div>
              <h1 class="text-2xl font-bold text-gray-900">Pills Paradise</h1>
              <p class="text-sm text-gray-500">Farmácia Online</p>
            </div>
          </div>
          <p class="text-xs text-gray-400 mt-2">contato@pillsparadise.com</p>
        </div>
        <div class="text-right">
          <p
            class="text-xs text-gray-500 uppercase tracking-wide font-semibold"
          >
            Comprovante de Pedido
          </p>
          <p class="text-3xl font-bold text-gray-900 mt-1">#{{ pedido.id }}</p>
          <p class="text-sm text-gray-600 mt-1">
            {{ formatarDataCompleta(pedido.dataCompra) }}
          </p>
          <div
            class="mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold"
            :class="statusBadgeClass(pedido.status)"
          >
            {{ statusLabel(pedido.status) }}
          </div>
        </div>
      </div>

      <!-- Dados do Cliente e Endereço -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div class="bg-gray-50 rounded-lg p-5">
          <h2
            class="text-xs uppercase tracking-wide font-bold text-gray-500 mb-3"
          >
            Dados do cliente
          </h2>
          <p class="font-semibold text-gray-900">{{ pedido.cliente.nome }}</p>
          <p class="text-sm text-gray-600">{{ pedido.cliente.email }}</p>
          <p v-if="pedido.cliente.telefone" class="text-sm text-gray-600">
            {{ pedido.cliente.telefone }}
          </p>
        </div>
        <div class="bg-gray-50 rounded-lg p-5">
          <h2
            class="text-xs uppercase tracking-wide font-bold text-gray-500 mb-3"
          >
            Endereço de entrega
          </h2>
          <p class="font-semibold text-gray-900">
            {{ pedido.cliente.endereco }}, {{ pedido.cliente.numero }}
          </p>
          <p v-if="pedido.cliente.complemento" class="text-sm text-gray-600">
            {{ pedido.cliente.complemento }}
          </p>
          <p class="text-sm text-gray-600" v-if="pedido.cliente.bairro">
            {{ pedido.cliente.bairro }}
          </p>
          <p class="text-sm text-gray-600">
            {{ pedido.cliente.cidade }} – {{ pedido.cliente.estado }}
          </p>
          <p class="text-sm text-gray-600">CEP: {{ pedido.cliente.cep }}</p>
        </div>
      </div>

      <!-- Itens do Pedido -->
      <div class="mb-8">
        <h2
          class="text-xs uppercase tracking-wide font-bold text-gray-500 mb-3"
        >
          Itens do pedido
        </h2>
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-gray-100 text-gray-600">
              <th class="text-left px-4 py-3 rounded-tl-lg">Produto</th>
              <th class="text-center px-4 py-3">Qtd.</th>
              <th class="text-right px-4 py-3">Preço Unit.</th>
              <th class="text-right px-4 py-3 rounded-tr-lg">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, idx) in pedido.itens"
              :key="item.id"
              :class="(idx as number) % 2 === 1 ? 'bg-gray-50' : 'bg-white'"
              class="border-b border-gray-100"
            >
              <td class="px-4 py-3 font-medium text-gray-900">
                {{ item.nome }}
              </td>
              <td class="px-4 py-3 text-center text-gray-600">
                {{ item.quantidade }}
              </td>
              <td class="px-4 py-3 text-right text-gray-600">
                {{ formatarMoeda(item.preco) }}
              </td>
              <td class="px-4 py-3 text-right font-semibold text-gray-900">
                {{ formatarMoeda(item.preco * item.quantidade) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Totais e Pagamento -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <!-- Forma de Pagamento -->
        <div class="bg-gray-50 rounded-lg p-5">
          <h2
            class="text-xs uppercase tracking-wide font-bold text-gray-500 mb-3"
          >
            Forma de pagamento
          </h2>
          <p class="font-semibold text-gray-900 capitalize">
            {{ pagamentoLabel(pedido.cliente.pagamento) }}
          </p>
        </div>

        <!-- Resumo Financeiro -->
        <div class="bg-gray-50 rounded-lg p-5 space-y-2">
          <h2
            class="text-xs uppercase tracking-wide font-bold text-gray-500 mb-3"
          >
            Resumo financeiro
          </h2>
          <div class="flex justify-between text-sm text-gray-600">
            <span>Subtotal:</span>
            <span>{{ formatarMoeda(pedido.subtotal || somaItens) }}</span>
          </div>
          <div class="flex justify-between text-sm text-gray-600">
            <span>Frete:</span>
            <span>{{ formatarMoeda(pedido.frete || 15) }}</span>
          </div>
          <div
            v-if="pedido.desconto > 0"
            class="flex justify-between text-sm text-green-600"
          >
            <span>Desconto:</span>
            <span>-{{ formatarMoeda(pedido.desconto) }}</span>
          </div>
          <div
            class="border-t border-gray-300 pt-2 mt-1 flex justify-between font-bold text-gray-900"
          >
            <span>TOTAL:</span>
            <span class="text-lg">{{ formatarMoeda(pedido.total) }}</span>
          </div>
        </div>
      </div>

      <div
        v-if="pedido.receitaStatus && pedido.receitaStatus !== 'nao_aplicavel'"
        class="mb-8 rounded-lg border p-5"
        :class="receitaStatusClass(pedido.receitaStatus)"
      >
        <h2 class="text-xs uppercase tracking-wide font-bold mb-3">
          Validação da receita
        </h2>
        <p class="font-semibold">
          Status: {{ receitaStatusLabel(pedido.receitaStatus) }}
        </p>
        <p class="mt-2 text-sm opacity-90">
          {{ receitaStatusMensagem(pedido.receitaStatus) }}
        </p>
        <a
          v-if="pedido.receitaArquivoUrl"
          :href="pedido.receitaArquivoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-3 inline-block text-sm font-semibold underline underline-offset-2"
        >
          Abrir receita enviada
        </a>
      </div>

      <!-- Histórico de Status -->
      <div v-if="pedido.historicoStatus?.length" class="mb-8 no-print">
        <h2
          class="text-xs uppercase tracking-wide font-bold text-gray-500 mb-4"
        >
          Histórico de status
        </h2>
        <div class="space-y-2">
          <div
            v-for="entrada in pedido.historicoStatus"
            :key="entrada.data"
            class="flex items-start gap-3 text-sm"
          >
            <span class="text-gray-400 whitespace-nowrap">{{
              formatarDataHora(entrada.data)
            }}</span>
            <span class="text-gray-600">→</span>
            <span class="font-semibold text-gray-900">{{
              statusLabel(entrada.status)
            }}</span>
          </div>
        </div>
      </div>

      <!-- Rodapé -->
      <div
        class="border-t-2 border-gray-200 pt-6 text-center text-xs text-gray-400"
      >
        <p class="font-semibold text-gray-500 mb-1">
          Pills Paradise — Sua farmácia online de confiança
        </p>
        <p>
          contato@pillsparadise.com · Emitido em
          {{ formatarDataCompleta(new Date().toISOString()) }}
        </p>
        <p class="mt-2 text-gray-300">
          Este documento é o comprovante do seu pedido. Guarde-o para
          referência.
        </p>
      </div>
    </div>

    <!-- Pedido não encontrado -->
    <div v-else class="text-center py-20">
      <h2 class="text-2xl font-bold text-gray-700 mb-2">
        Pedido não encontrado
      </h2>
      <p class="text-gray-500 mb-6">
        O pedido #{{ route.params.id }} não existe ou foi removido.
      </p>
      <NuxtLink
        to="/pedidos"
        class="inline-block bg-pastel-500 hover:bg-pastel-600 text-white font-bold py-3 px-8 rounded-lg transition"
      >
        Ver Meus Pedidos
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatarMoeda } from '~/utils/formatters'

definePageMeta({ layout: 'default' })

const route = useRoute()
const router = useRouter()

const pedido = ref<any>(null)
const carregando = ref(true)

onMounted(async () => {
  try {
    pedido.value = await $fetch(`/api/pedidos/${route.params.id}`)
  } catch {
    pedido.value = null
  } finally {
    carregando.value = false
  }
})

const somaItens = computed(() => {
  if (!pedido.value) return 0
  return pedido.value.itens.reduce(
    (acc: number, i: any) => acc + i.preco * i.quantidade,
    0,
  )
})

const formatarDataCompleta = (iso: string) => {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso))
}

const formatarDataHora = (iso: string) => {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso))
}

const statusLabel = (status: string) => {
  const map: Record<string, string> = {
    confirmado: 'Confirmado',
    processando: 'Processando',
    enviado: 'Enviado',
    entregue: 'Entregue',
    cancelado: 'Cancelado',
  }
  return map[status] || status || 'Confirmado'
}

const statusBadgeClass = (status: string) => {
  const map: Record<string, string> = {
    confirmado: 'bg-blue-100 text-blue-700',
    processando: 'bg-yellow-100 text-yellow-700',
    enviado: 'bg-purple-100 text-purple-700',
    entregue: 'bg-green-100 text-green-700',
    cancelado: 'bg-red-100 text-red-700',
  }
  return map[status] || 'bg-blue-100 text-blue-700'
}

const pagamentoLabel = (pagamento: string) => {
  const map: Record<string, string> = {
    credito: 'Cartão de Crédito',
    debito: 'Cartão de Débito',
    pix: 'PIX',
  }
  return map[pagamento] || pagamento || 'Não informado'
}

const receitaStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    pendente: 'Pendente',
    aprovada: 'Aprovada',
    rejeitada: 'Rejeitada',
  }

  return map[status] || status || 'Pendente'
}

const receitaStatusMensagem = (status: string) => {
  const map: Record<string, string> = {
    pendente:
      'A receita foi recebida e aguarda a análise do gerente responsável.',
    aprovada:
      'A receita foi aprovada pela gerência e o pedido pode seguir normalmente.',
    rejeitada:
      'A receita foi reprovada. Entre em contato com a farmácia para reenviar uma nova receita.',
  }

  return map[status] || ''
}

const receitaStatusClass = (status: string) => {
  const map: Record<string, string> = {
    pendente: 'border-amber-200 bg-amber-50 text-amber-900',
    aprovada: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    rejeitada: 'border-red-200 bg-red-50 text-red-900',
  }

  return map[status] || 'border-gray-200 bg-gray-50 text-gray-900'
}

const imprimirRelatorio = () => {
  window.print()
}
</script>

<style>
@media print {
  .no-print {
    display: none !important;
  }

  header,
  footer,
  nav {
    display: none !important;
  }

  body {
    font-size: 12pt;
    color: #000;
    background: #fff;
  }

  #relatorio {
    max-width: 100%;
    padding: 0;
    margin: 0;
  }

  table {
    page-break-inside: avoid;
  }
}
</style>
