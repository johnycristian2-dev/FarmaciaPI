<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="text-center mb-8">
      <div class="text-8xl text-green-500 mx-auto mb-6">✅</div>
      <h1 class="text-4xl font-bold text-pastel-900 mb-2">
        Compra Confirmada! 🎉
      </h1>
      <p class="text-xl text-pastel-700 mb-4">
        Obrigado por comprar na Pills Paradise
      </p>
    </div>

    <div
      class="bg-gradient-to-r from-pastel-200 to-pastel-300 rounded-xl p-8 mb-8"
    >
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <p class="text-pastel-700 text-sm">Número do Pedido</p>
          <p class="text-2xl font-bold text-pastel-900">{{ numeroPedido }}</p>
        </div>
        <div>
          <p class="text-pastel-700 text-sm">Data</p>
          <p class="text-lg font-bold text-pastel-900">{{ dataCompra }}</p>
        </div>
        <div>
          <p class="text-pastel-700 text-sm">Status</p>
          <p class="text-lg font-bold text-green-600">Confirmado</p>
        </div>
        <div>
          <p class="text-pastel-700 text-sm">Entrega Estimada</p>
          <p class="text-lg font-bold text-pastel-900">{{ dataEntrega }}</p>
        </div>
      </div>
    </div>

    <!-- Próximas Etapas -->
    <div class="bg-white rounded-xl shadow-md p-8 mb-8">
      <h2
        class="text-2xl font-bold text-pastel-900 mb-6 flex items-center gap-2"
      >
        ℹ️ Próximas Etapas
      </h2>
      <div class="space-y-4">
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0">
            <div
              class="flex items-center justify-center h-10 w-10 rounded-full bg-pastel-500 text-white font-bold"
            >
              ✓
            </div>
          </div>
          <div>
            <h3 class="font-semibold text-pastel-900">Pedido Confirmado</h3>
            <p class="text-pastel-700 text-sm">
              Seu pagamento foi processado com sucesso.
            </p>
          </div>
        </div>

        <div class="flex items-start gap-4">
          <div class="flex-shrink-0">
            <div
              class="flex items-center justify-center h-10 w-10 rounded-full bg-pastel-300 text-pastel-700 font-bold"
            >
              2
            </div>
          </div>
          <div>
            <h3 class="font-semibold text-pastel-900">Em Processamento</h3>
            <p class="text-pastel-700 text-sm">
              Seus medicamentos estão sendo preparados para envio.
            </p>
          </div>
        </div>

        <div class="flex items-start gap-4">
          <div class="flex-shrink-0">
            <div
              class="flex items-center justify-center h-10 w-10 rounded-full bg-pastel-300 text-pastel-700 font-bold"
            >
              3
            </div>
          </div>
          <div>
            <h3 class="font-semibold text-pastel-900">Enviado</h3>
            <p class="text-pastel-700 text-sm">
              Rastreie seus medicamentos com o código de envio.
            </p>
          </div>
        </div>

        <div class="flex items-start gap-4">
          <div class="flex-shrink-0">
            <div
              class="flex items-center justify-center h-10 w-10 rounded-full bg-pastel-300 text-pastel-700 font-bold"
            >
              4
            </div>
          </div>
          <div>
            <h3 class="font-semibold text-pastel-900">Entregue</h3>
            <p class="text-pastel-700 text-sm">
              Medicamentos chegando na sua porta!
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Dicas -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-pastel-50 rounded-lg p-6 border-l-4 border-pastel-500">
        <div class="text-4xl text-pastel-600 mb-3">📧</div>
        <h3 class="font-semibold text-pastel-900 mb-2">Email de Confirmação</h3>
        <p class="text-pastel-700 text-sm">
          Um email com detalhes do seu pedido foi enviado. Verifique sua caixa
          de entrada.
        </p>
      </div>

      <div class="bg-pastel-50 rounded-lg p-6 border-l-4 border-pastel-500">
        <div class="text-4xl text-pastel-600 mb-3">🚚</div>
        <h3 class="font-semibold text-pastel-900 mb-2">Entrega Rápida</h3>
        <p class="text-pastel-700 text-sm">
          Entrega prevista em até 24 horas. Frete grátis acima de R$ 100!
        </p>
      </div>

      <div class="bg-pastel-50 rounded-lg p-6 border-l-4 border-pastel-500">
        <div class="text-4xl text-pastel-600 mb-3">✅</div>
        <h3 class="font-semibold text-pastel-900 mb-2">Garantia</h3>
        <p class="text-pastel-700 text-sm">
          Seus medicamentos são 100% seguros. Satisfação garantida ou seu
          dinheiro de volta.
        </p>
      </div>
    </div>

    <!-- Botões de Ação -->
    <div class="flex flex-col md:flex-row gap-4 justify-center">
      <NuxtLink
        to="/"
        class="px-8 py-4 bg-gradient-to-r from-pastel-500 to-pastel-600 hover:from-pastel-600 hover:to-pastel-700 text-white font-bold rounded-lg transition transform hover:scale-105 text-center flex items-center justify-center gap-2"
      >
        🏪 Continuar Comprando
      </NuxtLink>
      <button
        @click="imprimirPedido"
        class="px-8 py-4 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-bold rounded-lg transition text-center flex items-center justify-center gap-2"
      >
        🖨️ Imprimir Pedido
      </button>
    </div>

    <!-- Footer Informativo -->
    <div
      class="mt-12 p-6 bg-pastel-100 rounded-lg text-center border-t-4 border-pastel-500"
    >
      <h3 class="text-lg font-bold text-pastel-900 mb-2">Precisa de ajuda?</h3>
      <p class="text-pastel-700 mb-4">Entre em contato com nosso suporte</p>
      <div class="flex flex-col md:flex-row justify-center gap-4">
        <a
          href="tel:1800-FARMACIA"
          class="text-pastel-600 hover:text-pastel-700 font-semibold"
        >
          ☎️ 1800-FARMACIA
        </a>
        <a
          href="mailto:contato@pillsparadise.com"
          class="text-pastel-600 hover:text-pastel-700 font-semibold"
        >
          📧 contato@pillsparadise.com
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatarData } from '~/utils/formatters'

const route = useRoute()
const numeroPedido = computed(() => route.query.id || 'N/A')
const dataCompra = computed(() => formatarData(new Date()))
const dataEntrega = computed(() => {
  const data = new Date()
  data.setDate(data.getDate() + 1) // Amanhã
  return formatarData(data)
})

const imprimirPedido = () => {
  window.print()
}
</script>
