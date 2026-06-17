<template>
  <div class="checkout-page mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
    <h1 class="text-4xl font-bold text-pastel-900 mb-12 text-center">
      Finalizar compra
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
            Endereço de entrega
          </h2>
          <div class="space-y-4">
            <div
              v-if="enderecosSalvos.length"
              class="bg-pastel-50 border border-pastel-200 rounded-lg p-3"
            >
              <label class="block text-sm font-semibold text-pastel-800 mb-2"
                >Usar endereço salvo</label
              >
              <div class="flex flex-col sm:flex-row gap-2">
                <select
                  v-model="enderecoSelecionadoId"
                  class="flex-1 px-3 py-2 rounded-lg border border-pastel-300 bg-white text-pastel-900"
                >
                  <option value="">Selecione...</option>
                  <option
                    v-for="item in enderecosSalvos"
                    :key="item.id"
                    :value="item.id"
                  >
                    {{ item.label }} - {{ item.endereco }}, {{ item.numero }}
                  </option>
                </select>
                <button
                  type="button"
                  @click="aplicarEnderecoSalvo"
                  :disabled="!enderecoSelecionadoId"
                  class="px-4 py-2 bg-pastel-500 hover:bg-pastel-600 disabled:opacity-50 text-white font-semibold rounded-lg"
                >
                  Aplicar
                </button>
              </div>
            </div>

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
                  <span>{{ buscandoCep ? 'Buscando...' : 'Buscar' }}</span>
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

            <div
              class="bg-pastel-50 border border-pastel-200 rounded-lg p-3 space-y-2"
            >
              <p class="text-sm font-semibold text-pastel-800">
                Salvar este endereço
              </p>
              <div class="flex flex-col sm:flex-row gap-2">
                <select
                  v-model="rotuloEnderecoAtual"
                  class="px-3 py-2 rounded-lg border border-pastel-300 bg-white text-pastel-900"
                >
                  <option value="Casa">Casa</option>
                  <option value="Trabalho">Trabalho</option>
                </select>
                <button
                  type="button"
                  @click="salvarEnderecoAtual"
                  class="px-4 py-2 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-semibold rounded-lg"
                >
                  Salvar endereço
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Método de Pagamento -->
        <div class="bg-white rounded-xl shadow-md p-6">
          <h2
            class="text-2xl font-bold text-pastel-900 mb-4 flex items-center gap-2"
          >
            Método de pagamento
          </h2>

          <div
            v-if="pagamentosSalvos.length"
            class="mb-4 bg-pastel-50 border border-pastel-200 rounded-lg p-3"
          >
            <label class="block text-sm font-semibold text-pastel-800 mb-2"
              >Usar método salvo</label
            >
            <div class="flex flex-col sm:flex-row gap-2">
              <select
                v-model="pagamentoSelecionadoId"
                class="flex-1 px-3 py-2 rounded-lg border border-pastel-300 bg-white text-pastel-900"
              >
                <option value="">Selecione...</option>
                <option
                  v-for="item in pagamentosSalvos"
                  :key="item.id"
                  :value="item.id"
                >
                  {{ item.nome }} - {{ item.descricao
                  }}{{ item.favorito ? ' (favorito)' : '' }}
                </option>
              </select>
              <button
                type="button"
                @click="aplicarPagamentoSalvo"
                :disabled="!pagamentoSelecionadoId"
                class="px-4 py-2 bg-pastel-500 hover:bg-pastel-600 disabled:opacity-50 text-white font-semibold rounded-lg"
              >
                Aplicar
              </button>
            </div>
          </div>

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
              <span class="font-semibold text-pastel-900"
                >Cartão de Débito</span
              >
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
              <span class="font-semibold text-pastel-900">PIX</span>
            </label>
          </div>

          <div
            class="mt-4 bg-pastel-50 border border-pastel-200 rounded-lg p-3 space-y-2"
          >
            <p class="text-sm font-semibold text-pastel-800">
              Salvar pagamento favorito
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
              <input
                v-model="novoPagamentoNome"
                type="text"
                placeholder="Ex: Cartao Nubank"
                class="px-3 py-2 rounded-lg border border-pastel-300 bg-white text-pastel-900"
              />
              <input
                v-model="novoPagamentoDescricao"
                type="text"
                placeholder="Ex: final 1234"
                class="px-3 py-2 rounded-lg border border-pastel-300 bg-white text-pastel-900"
              />
            </div>
            <div class="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                @click="salvarPagamentoAtual"
                class="px-4 py-2 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-semibold rounded-lg"
              >
                Salvar método
              </button>
              <button
                v-if="pagamentoSelecionadoId"
                type="button"
                @click="definirFavorito"
                class="px-4 py-2 bg-yellow-200 hover:bg-yellow-300 text-yellow-900 font-semibold rounded-lg"
              >
                Marcar favorito
              </button>
            </div>
          </div>
        </div>

        <div
          v-if="carrinhoTemControlado"
          class="bg-white rounded-xl shadow-md p-6 space-y-4"
        >
          <h2
            class="text-2xl font-bold text-pastel-900 mb-2 flex items-center gap-2"
          >
            Receita médica
          </h2>

          <div class="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p class="text-sm font-semibold text-amber-900">
              Este pedido possui medicamentos controlados.
            </p>
            <p class="mt-1 text-sm text-amber-800">
              Envie a receita para validar os itens abaixo antes da separação:
            </p>
            <ul class="mt-3 space-y-1 text-sm text-amber-900">
              <li
                v-for="item in medicamentosControlados"
                :key="`receita-${item.id}`"
              >
                {{ item.nome }} x{{ item.quantidade }}
              </li>
            </ul>
          </div>

          <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label
              class="inline-flex cursor-pointer items-center justify-center rounded-lg bg-pastel-600 px-4 py-3 font-semibold text-white hover:bg-pastel-700"
            >
              {{
                enviandoReceita
                  ? 'Enviando...'
                  : receitaUploadUrl
                    ? 'Trocar receita'
                    : 'Selecionar receita'
              }}
              <input
                type="file"
                accept="image/*,.pdf,application/pdf"
                class="hidden"
                :disabled="enviandoReceita"
                @change="selecionarReceitaMedica"
              />
            </label>

            <span v-if="receitaNomeArquivo" class="text-sm text-pastel-700">
              {{ receitaNomeArquivo }}
            </span>
          </div>

          <div
            v-if="receitaUploadUrl"
            class="flex flex-col gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"
          >
            <span>Receita anexada com sucesso.</span>
            <a
              :href="receitaUploadUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold text-emerald-700 underline"
            >
              Visualizar anexo
            </a>
          </div>
        </div>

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
              v-for="item in itensCheckout"
              :key="item.id"
              class="flex justify-between items-start pb-3 border-b border-pastel-200"
            >
              <div>
                <p class="font-semibold text-pastel-900">{{ item.nome }}</p>
                <p class="text-sm text-pastel-600">{{ item.quantidade }}x</p>
                <p v-if="item.exigeReceita" class="text-xs text-amber-700">
                  Receita obrigatória
                </p>
                <p class="text-xs text-pastel-500">
                  Frete: {{ formatarMoeda(item.frete * item.quantidade) }}
                </p>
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
            <div class="flex justify-between text-pastel-700 text-sm">
              <span>Fator regional ({{ estadoFrete || 'N/I' }}):</span>
              <span>{{ multiplicadorFrete.toFixed(2) }}x</span>
            </div>
            <div class="flex justify-between text-pastel-800">
              <span>Frete:</span>
              <span>{{ formatarMoeda(frete) }}</span>
            </div>
            <div class="flex justify-between text-pastel-700 text-sm">
              <span>Previsão:</span>
              <span>{{ previsaoEntregaTexto }}</span>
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
import { useProdutos } from '~/composables/useProdutos'
import { formatarMoeda } from '~/utils/formatters'

const { carrinho, total, freteTotal, limparCarrinho } = useCarrinho()
const { buscarCep, buscandoCep, erroCep } = useViaCep()
const { usuario } = useAuth()
const { produtos, carregarProdutos } = useProdutos()
const router = useRouter()

type TipoPagamento = 'credito' | 'debito' | 'pix'

interface EnderecoSalvo {
  id: string
  label: string
  cep: string
  endereco: string
  numero: string
  complemento: string
  bairro: string
  cidade: string
  estado: string
}

interface PagamentoSalvo {
  id: string
  nome: string
  descricao: string
  tipo: TipoPagamento
  favorito: boolean
}

const CHAVE_ENDERECOS = 'pp_enderecos_salvos'
const CHAVE_PAGAMENTOS = 'pp_pagamentos_salvos'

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
  pagamento: 'credito' as TipoPagamento,
  termos: false,
})

const enderecosSalvos = ref<EnderecoSalvo[]>([])
const enderecoSelecionadoId = ref('')
const rotuloEnderecoAtual = ref('Casa')

const pagamentosSalvos = ref<PagamentoSalvo[]>([])
const pagamentoSelecionadoId = ref('')
const novoPagamentoNome = ref('')
const novoPagamentoDescricao = ref('')
const enviandoReceita = ref(false)
const receitaUploadUrl = ref('')
const receitaNomeArquivo = ref('')

const salvarNoStorage = <T,>(chave: string, dados: T) => {
  if (typeof window === 'undefined') return
  localStorage.setItem(chave, JSON.stringify(dados))
}

const carregarDoStorage = <T,>(chave: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback
  const bruto = localStorage.getItem(chave)
  if (!bruto) return fallback
  try {
    return JSON.parse(bruto) as T
  } catch {
    return fallback
  }
}

// Pré-preencher com dados do usuário logado
onMounted(async () => {
  await carregarProdutos({ force: true })

  enderecosSalvos.value = carregarDoStorage(CHAVE_ENDERECOS, [])
  pagamentosSalvos.value = carregarDoStorage(CHAVE_PAGAMENTOS, [])

  const favorito = pagamentosSalvos.value.find((item) => item.favorito)
  if (favorito) {
    pagamentoSelecionadoId.value = favorito.id
    formulario.value.pagamento = favorito.tipo
  }

  if (usuario.value) {
    formulario.value.nome = usuario.value.name || ''
    formulario.value.email = usuario.value.email || ''
    formulario.value.telefone = usuario.value.telefone || ''
  }
})

const itensCheckout = computed(() =>
  carrinho.value.map((item) => {
    const produtoAtual = produtos.value.find(
      (produto) => produto.id === item.id,
    )

    return {
      ...item,
      exigeReceita: Boolean(produtoAtual?.exigeReceita ?? item.exigeReceita),
    }
  }),
)

const medicamentosControlados = computed(() =>
  itensCheckout.value.filter((item) => item.exigeReceita),
)

const carrinhoTemControlado = computed(
  () => medicamentosControlados.value.length > 0,
)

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

const salvarEnderecoAtual = () => {
  if (
    !formulario.value.cep ||
    !formulario.value.endereco ||
    !formulario.value.numero
  ) {
    alert('Preencha CEP, endereço e número para salvar o endereço.')
    return
  }

  const novoEndereco: EnderecoSalvo = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    label: rotuloEnderecoAtual.value,
    cep: formulario.value.cep,
    endereco: formulario.value.endereco,
    numero: formulario.value.numero,
    complemento: formulario.value.complemento,
    bairro: formulario.value.bairro,
    cidade: formulario.value.cidade,
    estado: formulario.value.estado,
  }

  enderecosSalvos.value = enderecosSalvos.value
    .filter((item) => item.label !== novoEndereco.label)
    .concat(novoEndereco)

  salvarNoStorage(CHAVE_ENDERECOS, enderecosSalvos.value)
  enderecoSelecionadoId.value = novoEndereco.id
  alert(`Endereço ${novoEndereco.label.toLowerCase()} salvo com sucesso.`)
}

const aplicarEnderecoSalvo = () => {
  const selecionado = enderecosSalvos.value.find(
    (item) => item.id === enderecoSelecionadoId.value,
  )
  if (!selecionado) return

  formulario.value.cep = selecionado.cep
  formulario.value.endereco = selecionado.endereco
  formulario.value.numero = selecionado.numero
  formulario.value.complemento = selecionado.complemento
  formulario.value.bairro = selecionado.bairro
  formulario.value.cidade = selecionado.cidade
  formulario.value.estado = selecionado.estado
}

const salvarPagamentoAtual = () => {
  if (!novoPagamentoNome.value.trim()) {
    alert('Informe um nome para o pagamento salvo.')
    return
  }

  const novoMetodo: PagamentoSalvo = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    nome: novoPagamentoNome.value.trim(),
    descricao: novoPagamentoDescricao.value.trim() || 'Sem detalhes',
    tipo: formulario.value.pagamento,
    favorito: pagamentosSalvos.value.length === 0,
  }

  pagamentosSalvos.value.push(novoMetodo)
  salvarNoStorage(CHAVE_PAGAMENTOS, pagamentosSalvos.value)
  pagamentoSelecionadoId.value = novoMetodo.id
  novoPagamentoNome.value = ''
  novoPagamentoDescricao.value = ''
  alert('Método de pagamento salvo.')
}

const aplicarPagamentoSalvo = () => {
  const selecionado = pagamentosSalvos.value.find(
    (item) => item.id === pagamentoSelecionadoId.value,
  )
  if (!selecionado) return
  formulario.value.pagamento = selecionado.tipo
}

const definirFavorito = () => {
  pagamentosSalvos.value = pagamentosSalvos.value.map((item) => ({
    ...item,
    favorito: item.id === pagamentoSelecionadoId.value,
  }))
  salvarNoStorage(CHAVE_PAGAMENTOS, pagamentosSalvos.value)
}

const uploadReceitaMedica = async (file: File) => {
  const body = new FormData()
  body.append('receita', file)

  return await $fetch<{ url: string; filename: string }>(
    '/api/uploads/receita-medica',
    {
      method: 'POST',
      body,
    },
  )
}

const selecionarReceitaMedica = async (event: Event) => {
  const target = event.target as HTMLInputElement | null
  const file = target?.files?.[0]
  if (!file) return

  enviandoReceita.value = true
  try {
    const resposta = await uploadReceitaMedica(file)
    receitaUploadUrl.value = resposta.url
    receitaNomeArquivo.value = resposta.filename || file.name
  } catch (error: any) {
    alert(error?.data?.message || 'Erro ao enviar a receita médica.')
  } finally {
    enviandoReceita.value = false
    if (target) target.value = ''
  }
}

const processando = ref(false)
const desconto = ref(0)

const estadoFrete = computed(() =>
  formulario.value.estado?.toUpperCase().trim(),
)

const multiplicadorPorUf: Record<string, number> = {
  SP: 1,
  RJ: 1.05,
  MG: 1.08,
  ES: 1.1,
  PR: 1.12,
  SC: 1.14,
  RS: 1.16,
  DF: 1.18,
  GO: 1.2,
  MS: 1.2,
  MT: 1.22,
  BA: 1.25,
  SE: 1.25,
  AL: 1.27,
  PE: 1.28,
  PB: 1.28,
  RN: 1.3,
  CE: 1.32,
  PI: 1.33,
  MA: 1.35,
  TO: 1.35,
  PA: 1.38,
  AP: 1.4,
  AM: 1.45,
  RO: 1.45,
  AC: 1.5,
  RR: 1.5,
}

const multiplicadorFrete = computed(() => {
  const uf = estadoFrete.value
  const fatorUf = !uf ? 1 : multiplicadorPorUf[uf] || 1.25
  const cepLimpo = formulario.value.cep.replace(/\D/g, '')
  const prefixo = cepLimpo ? Number(cepLimpo[0]) : 0
  const fatorCep =
    prefixo <= 2 ? 1 : prefixo <= 5 ? 1.08 : prefixo <= 7 ? 1.15 : 1.25
  return Number((fatorUf * fatorCep).toFixed(2))
})

const frete = computed(() => {
  return Number((freteTotal.value * multiplicadorFrete.value).toFixed(2))
})

const totalFinal = computed(() => {
  return total.value + frete.value - desconto.value
})

const prazoEntregaDias = computed(() => {
  const fator = multiplicadorFrete.value
  if (fator <= 1.1) return 1
  if (fator <= 1.25) return 2
  if (fator <= 1.45) return 3
  return 4
})

const dataEntregaEstimada = computed(() => {
  const data = new Date()
  data.setDate(data.getDate() + prazoEntregaDias.value)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
  }).format(data)
})

const previsaoEntregaTexto = computed(() => {
  const cidade = formulario.value.cidade?.trim()
  const uf = estadoFrete.value
  const destino = cidade && uf ? `${cidade}/${uf}` : uf || 'sua região'
  return `${prazoEntregaDias.value} dia(s) para ${destino} (até ${dataEntregaEstimada.value})`
})

const finalizarCompra = async () => {
  if (!usuario.value?.id) {
    alert('Faça login para concluir a compra.')
    return
  }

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

  if (carrinhoTemControlado.value && !receitaUploadUrl.value) {
    alert('Envie a receita médica para os medicamentos controlados.')
    return
  }

  processando.value = true
  try {
    const pedido = (await $fetch('/api/pedidos', {
      method: 'POST',
      body: {
        usuarioId: usuario.value?.id,
        cliente: formulario.value,
        itens: itensCheckout.value,
        subtotal: total.value,
        frete: frete.value,
        desconto: desconto.value,
        total: totalFinal.value,
        receita: carrinhoTemControlado.value
          ? {
              arquivoUrl: receitaUploadUrl.value,
              nomeArquivo: receitaNomeArquivo.value,
            }
          : null,
      },
    })) as any

    limparCarrinho()
    await router.push(`/compra-confirmada?id=${pedido.id}`)
  } catch (error: any) {
    alert(error?.data?.message || 'Erro ao finalizar a compra.')
  } finally {
    processando.value = false
  }
}

// Auto-aplicar desconto se estiver logado ou tiver cupom
// (onMounted já definido acima para pré-preencher o formulário)
</script>

<style scoped>
.checkout-page {
  animation: revealCheckout 0.55s ease both;
}

.checkout-page :deep(.bg-white) {
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 20px 50px -34px rgba(15, 23, 42, 0.3);
}

.checkout-page :deep(.bg-pastel-50),
.checkout-page :deep(.bg-pastel-100),
.checkout-page :deep(.bg-pastel-200) {
  background-color: #f4f8f5 !important;
}

.checkout-page :deep(.text-pastel-900) {
  color: #111827 !important;
}

.checkout-page :deep(.text-pastel-800),
.checkout-page :deep(.text-pastel-700),
.checkout-page :deep(.text-pastel-600) {
  color: #334155 !important;
}

.checkout-page :deep(input),
.checkout-page :deep(select),
.checkout-page :deep(textarea) {
  border-radius: 0.8rem;
  border-color: rgba(15, 23, 42, 0.14) !important;
}

.checkout-page :deep(input:focus),
.checkout-page :deep(select:focus),
.checkout-page :deep(textarea:focus) {
  border-color: #10b981 !important;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.14);
}

.checkout-page :deep(.from-pastel-500),
.checkout-page :deep(.from-pastel-600) {
  --tw-gradient-from: #047857 var(--tw-gradient-from-position) !important;
}

.checkout-page :deep(.to-pastel-600),
.checkout-page :deep(.to-pastel-700) {
  --tw-gradient-to: #065f46 var(--tw-gradient-to-position) !important;
}

@keyframes revealCheckout {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
