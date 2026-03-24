<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-4xl font-bold text-pastel-900 mb-12 text-center">
      💳 Finalizar Compra
    </h1>

    <div
      v-if="carrinho.length > 0"
      class="grid grid-cols-1 lg:grid-cols-3 gap-8"
    >
      <!-- Formulário -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Dados de Entrega -->
        <div class="bg-white rounded-xl shadow-md p-6">
          <h2
            class="text-2xl font-bold text-pastel-900 mb-4 flex items-center gap-2"
          >
            🚚 Endereço de Entrega
          </h2>
          <div class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                v-model="formulario.nome"
                type="text"
                placeholder="Nome completo"
                class="w-full px-4 py-3 bg-pastel-50 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900"
              />
              <input
                v-model="formulario.email"
                type="email"
                placeholder="Email"
                class="w-full px-4 py-3 bg-pastel-50 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900"
              />
            </div>
            <input
              v-model="formulario.telefone"
              type="tel"
              placeholder="Telefone"
              class="w-full px-4 py-3 bg-pastel-50 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900"
            />
            <!-- CEP com busca automática -->
            <div>
              <div class="flex gap-2">
                <input
                  v-model="formulario.cep"
                  type="text"
                  placeholder="CEP (ex: 01310-100)"
                  maxlength="9"
                  @blur="buscarEnderecoPorCep"
                  :class="[
                    'flex-1 px-4 py-3 bg-pastel-50 border-2 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900',
                    erroCep ? 'border-red-400' : 'border-pastel-200',
                  ]"
                />
                <button
                  type="button"
                  @click="buscarEnderecoPorCep"
                  :disabled="buscandoCep"
                  class="px-4 py-3 bg-pastel-500 hover:bg-pastel-600 disabled:opacity-50 text-white font-bold rounded-lg transition flex items-center gap-1 whitespace-nowrap"
                >
                  <span :class="{ 'animate-spin': buscandoCep }">{{
                    buscandoCep ? '⏳' : '🔍'
                  }}</span>
                  <span class="hidden sm:inline">Buscar CEP</span>
                </button>
              </div>
              <p v-if="erroCep" class="text-red-500 text-sm mt-1">
                {{ erroCep }}
              </p>
            </div>
            <input
              v-model="formulario.endereco"
              type="text"
              placeholder="Rua / Logradouro"
              class="w-full px-4 py-3 bg-pastel-50 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900"
            />
            <div class="grid grid-cols-2 gap-4">
              <input
                v-model="formulario.numero"
                type="text"
                placeholder="Número"
                class="w-full px-4 py-3 bg-pastel-50 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900"
              />
              <input
                v-model="formulario.complemento"
                type="text"
                placeholder="Complemento"
                class="w-full px-4 py-3 bg-pastel-50 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900"
              />
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                v-model="formulario.bairro"
                type="text"
                placeholder="Bairro"
                class="w-full px-4 py-3 bg-pastel-50 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900"
              />
              <input
                v-model="formulario.cidade"
                type="text"
                placeholder="Cidade"
                class="w-full px-4 py-3 bg-pastel-50 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900"
              />
              <input
                v-model="formulario.estado"
                type="text"
                placeholder="Estado"
                class="w-full px-4 py-3 bg-pastel-50 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition text-pastel-900"
              />
            </div>
          </div>
        </div>

        <!-- Método de Pagamento -->
        <div class="bg-white rounded-xl shadow-md p-6">
          <h2
            class="text-2xl font-bold text-pastel-900 mb-4 flex items-center gap-2"
          >
            💳 Método de Pagamento
          </h2>
          <div class="space-y-3">
            <label
              class="flex items-center p-4 border-2 border-pastel-300 rounded-lg cursor-pointer hover:bg-pastel-50 transition"
              :class="{
                'bg-pastel-100 border-pastel-500':
                  formulario.pagamento === 'credito',
              }"
            >
              <input
                v-model="formulario.pagamento"
                type="radio"
                value="credito"
                class="mr-3"
              />
              💳
              <span class="font-semibold text-pastel-900"
                >Cartão de Crédito</span
              >
            </label>
            <label
              class="flex items-center p-4 border-2 border-pastel-300 rounded-lg cursor-pointer hover:bg-pastel-50 transition"
              :class="{
                'bg-pastel-100 border-pastel-500':
                  formulario.pagamento === 'debito',
              }"
            >
              <input
                v-model="formulario.pagamento"
                type="radio"
                value="debito"
                class="mr-3"
              />
              🏦
              <span class="font-semibold text-pastel-900">Débito</span>
            </label>
            <label
              class="flex items-center p-4 border-2 border-pastel-300 rounded-lg cursor-pointer hover:bg-pastel-50 transition"
              :class="{
                'bg-pastel-100 border-pastel-500':
                  formulario.pagamento === 'pix',
              }"
            >
              <input
                v-model="formulario.pagamento"
                type="radio"
                value="pix"
                class="mr-3"
              />
              💰
              <span class="font-semibold text-pastel-900">PIX</span>
            </label>
          </div>
        </div>
        💰

        <!-- Informações adicionais -->
        <div class="bg-pastel-50 p-6 rounded-xl border-l-4 border-pastel-500">
          <label class="flex items-center gap-3 cursor-pointer">
            <input
              v-model="formulario.termos"
              type="checkbox"
              class="w-5 h-5"
            />
            <span class="text-pastel-800">
              Concordo com os termos e condições de entrega e política de
              privacidade
            </span>
          </label>
        </div>
      </div>

      <!-- Resumo do Pedido -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-xl shadow-md p-6 sticky top-20 space-y-6">
          <h2 class="text-2xl font-bold text-pastel-900">Resumo</h2>

          <!-- Items -->
          <div class="space-y-3 max-h-64 overflow-y-auto">
            <div
              v-for="item in carrinho"
              :key="item.id"
              class="flex justify-between items-start pb-3 border-b border-pastel-200"
            >
              <div>
                <p class="font-semibold text-pastel-900">{{ item.nome }}</p>
                <p class="text-sm text-pastel-600">{{ item.quantidade }}x</p>
              </div>
              <p class="font-semibold text-pastel-600">
                {{ formatarMoeda(item.preco * item.quantidade) }}
              </p>
            </div>
          </div>

          <!-- Totais -->
          <div class="bg-pastel-50 p-4 rounded-lg space-y-2">
            <div class="flex justify-between text-pastel-800">
              <span>Subtotal:</span>
              <span>{{ formatarMoeda(total) }}</span>
            </div>
            <div class="flex justify-between text-pastel-800">
              <span>Frete:</span>
              <span>{{ formatarMoeda(frete) }}</span>
            </div>
            <div class="flex justify-between text-pastel-800">
              <span v-if="desconto > 0">Desconto:</span>
              <span v-if="desconto > 0" class="text-green-600"
                >-{{ formatarMoeda(desconto) }}</span
              >
            </div>
          </div>

          <!-- Total Final -->
          <div
            class="bg-gradient-to-r from-pastel-500 to-pastel-600 text-white p-4 rounded-lg"
          >
            <p class="text-sm mb-1">Valor Total</p>
            <p class="text-3xl font-bold">{{ formatarMoeda(totalFinal) }}</p>
          </div>

          <!-- Botão de Finalizar -->
          <button
            v-if="formulario.termos"
            @click="finalizarCompra"
            :disabled="processando"
            class="w-full bg-gradient-to-r from-pastel-500 to-pastel-600 hover:from-pastel-600 hover:to-pastel-700 disabled:opacity-50 text-white font-bold py-4 rounded-lg transition transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <span v-if="!processando" class="text-xl">✅</span>
            <span v-else class="text-xl animate-spin">⏳</span>
            {{ processando ? 'Processando...' : 'Finalizar Compra' }}
          </button>
          <button
            v-else
            disabled
            class="w-full bg-gray-300 text-gray-500 font-bold py-4 rounded-lg cursor-not-allowed"
          >
            Aceite os termos para continuar
          </button>

          <!-- Voltar -->
          <NuxtLink
            to="/"
            class="w-full bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-bold py-3 rounded-lg transition text-center"
          >
            Continuar Comprando
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Carrinho vazio -->
    <div v-else class="text-center py-16">
      <div class="text-8xl text-pastel-300 mx-auto mb-4">🛒</div>
      <h2 class="text-3xl font-bold text-pastel-700 mb-4">
        Seu carrinho está vazio
      </h2>
      <p class="text-pastel-600 mb-8 text-lg">
        Adicione medicamentos ao carrinho para fazer uma compra.
      </p>
      <NuxtLink
        to="/"
        class="inline-block bg-gradient-to-r from-pastel-500 to-pastel-600 text-white font-bold py-3 px-8 rounded-lg hover:from-pastel-600 hover:to-pastel-700 transition"
      >
        Explorar Catálogo
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCarrinho } from '~/composables/useCarrinho'
import { useViaCep } from '~/composables/useViaCep'
import { useAuth } from '~/composables/useAuth'
import { formatarMoeda } from '~/utils/formatters'

const { carrinho, total, limparCarrinho } = useCarrinho()
const { buscarCep, buscandoCep, erroCep } = useViaCep()
const { usuario } = useAuth()
const router = useRouter()

const formulario = ref({
  nome: '',
  email: '',
  telefone: '',
  cep: '',
  endereco: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  estado: '',
  pagamento: 'credito',
  termos: false,
})

// Pré-preencher com dados do usuário logado
onMounted(() => {
  if (usuario.value) {
    formulario.value.nome = usuario.value.name || ''
    formulario.value.email = usuario.value.email || ''
    formulario.value.telefone = usuario.value.telefone || ''
  }
})

// Máscara de CEP: 00000-000
watch(
  () => formulario.value.cep,
  (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 8)
    formulario.value.cep =
      digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits
  },
)

const buscarEnderecoPorCep = async () => {
  const endereco = await buscarCep(formulario.value.cep)
  if (endereco) {
    formulario.value.endereco = endereco.logradouro
    formulario.value.bairro = endereco.bairro
    formulario.value.cidade = endereco.localidade
    formulario.value.estado = endereco.uf
    if (endereco.complemento) {
      formulario.value.complemento = endereco.complemento
    }
  }
}

const processando = ref(false)
const frete = ref(15.0)
const desconto = ref(0)

const totalFinal = computed(() => {
  return total.value + frete.value - desconto.value
})

const finalizarCompra = async () => {
  if (!formulario.value.termos) {
    alert('Por favor, aceite os termos e condições')
    return
  }

  if (
    !formulario.value.nome ||
    !formulario.value.email ||
    !formulario.value.endereco
  ) {
    alert('Por favor, preencha todos os campos obrigatórios')
    return
  }

  processando.value = true
  try {
    const pedido = (await $fetch('/api/pedidos', {
      method: 'POST',
      body: {
        usuarioId: usuario.value?.id,
        cliente: formulario.value,
        itens: carrinho.value,
        subtotal: total.value,
        frete: frete.value,
        desconto: desconto.value,
        total: totalFinal.value,
      },
    })) as any

    limparCarrinho()
    await router.push(`/compra-confirmada?id=${pedido.id}`)
  } finally {
    processando.value = false
  }
}

// Auto-aplicar desconto se estiver logado ou tiver cupom
// (onMounted já definido acima para pré-preencher o formulário)
</script>
