<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <section class="rounded-3xl border border-[#cfe1f0] bg-gradient-to-r from-[#0f2d4a] via-[#1a4d79] to-[#1f7ae0] text-white p-7 md:p-10 mb-8 pp-enter">
      <p class="uppercase tracking-[0.2em] text-xs text-[#b4d8ff] mb-2">Checkout seguro</p>
      <h1 class="text-3xl md:text-4xl font-extrabold mb-3">Finalizar Compra</h1>
      <p class="text-[#d2e8ff] max-w-2xl">
        Revise endereco, pagamento e prazo de entrega para concluir seu pedido com seguranca.
      </p>
    </section>

    <div
      v-if="carrinho.length > 0"
      class="grid grid-cols-1 lg:grid-cols-3 gap-8"
    >
      <div class="lg:col-span-2 space-y-8">
        <div class="pp-surface rounded-2xl p-6 md:p-7">
          <h2 class="text-2xl font-bold text-[#12263a] mb-5 flex items-center gap-2">
            🚚 Endereço de Entrega
          </h2>
          <div class="space-y-4">
            <div
              v-if="enderecosSalvos.length"
              class="bg-[#f6fbff] border border-[#d9e7f3] rounded-xl p-3"
            >
              <label class="block text-sm font-semibold text-[#36506a] mb-2"
                >Usar endereço salvo</label
              >
              <div class="flex flex-col sm:flex-row gap-2">
                <select
                  v-model="enderecoSelecionadoId"
                  class="flex-1 px-3 py-2.5 rounded-xl border border-[#d9e7f3] bg-white text-[#12263a] pp-ring-focus"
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
                  class="px-4 py-2.5 bg-[#1f7ae0] hover:bg-[#125fba] disabled:opacity-50 text-white font-semibold rounded-xl"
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
                class="w-full px-4 py-3 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl pp-ring-focus transition text-[#12263a]"
              />
              <input
                v-model="formulario.email"
                type="email"
                placeholder="Email"
                class="w-full px-4 py-3 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl pp-ring-focus transition text-[#12263a]"
              />
            </div>
            <input
              v-model="formulario.telefone"
              type="tel"
              placeholder="Telefone"
              class="w-full px-4 py-3 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl pp-ring-focus transition text-[#12263a]"
            />
            <div>
              <div class="flex gap-2">
                <input
                  v-model="formulario.cep"
                  type="text"
                  placeholder="CEP (ex: 01310-100)"
                  maxlength="9"
                  @blur="buscarEnderecoPorCep"
                  :class="[
                    'flex-1 px-4 py-3 bg-[#f6fbff] border rounded-xl pp-ring-focus transition text-[#12263a]',
                    erroCep ? 'border-red-400' : 'border-[#d9e7f3]',
                  ]"
                />
                <button
                  type="button"
                  @click="buscarEnderecoPorCep"
                  :disabled="buscandoCep"
                  class="px-4 py-3 bg-[#1f7ae0] hover:bg-[#125fba] disabled:opacity-50 text-white font-bold rounded-xl transition flex items-center gap-1 whitespace-nowrap"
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
              class="w-full px-4 py-3 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl pp-ring-focus transition text-[#12263a]"
            />
            <div class="grid grid-cols-2 gap-4">
              <input
                v-model="formulario.numero"
                type="text"
                placeholder="Número"
                class="w-full px-4 py-3 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl pp-ring-focus transition text-[#12263a]"
              />
              <input
                v-model="formulario.complemento"
                type="text"
                placeholder="Complemento"
                class="w-full px-4 py-3 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl pp-ring-focus transition text-[#12263a]"
              />
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                v-model="formulario.bairro"
                type="text"
                placeholder="Bairro"
                class="w-full px-4 py-3 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl pp-ring-focus transition text-[#12263a]"
              />
              <input
                v-model="formulario.cidade"
                type="text"
                placeholder="Cidade"
                class="w-full px-4 py-3 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl pp-ring-focus transition text-[#12263a]"
              />
              <input
                v-model="formulario.estado"
                type="text"
                placeholder="Estado"
                class="w-full px-4 py-3 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl pp-ring-focus transition text-[#12263a]"
              />
            </div>

            <div
              class="bg-[#f6fbff] border border-[#d9e7f3] rounded-xl p-3 space-y-2"
            >
              <p class="text-sm font-semibold text-[#36506a]">
                Salvar este endereço
              </p>
              <div class="flex flex-col sm:flex-row gap-2">
                <select
                  v-model="rotuloEnderecoAtual"
                  class="px-3 py-2.5 rounded-xl border border-[#d9e7f3] bg-white text-[#12263a] pp-ring-focus"
                >
                  <option value="Casa">Casa</option>
                  <option value="Trabalho">Trabalho</option>
                </select>
                <button
                  type="button"
                  @click="salvarEnderecoAtual"
                  class="px-4 py-2.5 bg-[#deebf8] hover:bg-[#cfe1f3] text-[#193650] font-semibold rounded-xl"
                >
                  Salvar endereço
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="pp-surface rounded-2xl p-6 md:p-7">
          <h2 class="text-2xl font-bold text-[#12263a] mb-5 flex items-center gap-2">
            💳 Método de Pagamento
          </h2>

          <div
            v-if="pagamentosSalvos.length"
            class="mb-4 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl p-3"
          >
            <label class="block text-sm font-semibold text-[#36506a] mb-2"
              >Usar método salvo</label
            >
            <div class="flex flex-col sm:flex-row gap-2">
              <select
                v-model="pagamentoSelecionadoId"
                class="flex-1 px-3 py-2.5 rounded-xl border border-[#d9e7f3] bg-white text-[#12263a] pp-ring-focus"
              >
                <option value="">Selecione...</option>
                <option
                  v-for="item in pagamentosSalvos"
                  :key="item.id"
                  :value="item.id"
                >
                  {{ item.nome }} - {{ item.descricao
                  }}{{ item.favorito ? ' ⭐' : '' }}
                </option>
              </select>
              <button
                type="button"
                @click="aplicarPagamentoSalvo"
                :disabled="!pagamentoSelecionadoId"
                class="px-4 py-2.5 bg-[#1f7ae0] hover:bg-[#125fba] disabled:opacity-50 text-white font-semibold rounded-xl"
              >
                Aplicar
              </button>
            </div>
          </div>

          <div class="space-y-3">
            <label
              class="flex items-center p-4 border border-[#d9e7f3] rounded-xl cursor-pointer hover:bg-[#f6fbff] transition"
              :class="{
                'bg-[#e8f4ff] border-[#1f7ae0]':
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
              <span class="font-semibold text-[#193650]"
                >Cartão de Crédito</span
              >
            </label>
            <label
              class="flex items-center p-4 border border-[#d9e7f3] rounded-xl cursor-pointer hover:bg-[#f6fbff] transition"
              :class="{
                'bg-[#e8f4ff] border-[#1f7ae0]':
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
              <span class="font-semibold text-[#193650]">Débito</span>
            </label>
            <label
              class="flex items-center p-4 border border-[#d9e7f3] rounded-xl cursor-pointer hover:bg-[#f6fbff] transition"
              :class="{
                'bg-[#e8f4ff] border-[#1f7ae0]':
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
              <span class="font-semibold text-[#193650]">PIX</span>
            </label>
          </div>

          <div
            class="mt-4 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl p-3 space-y-2"
          >
            <p class="text-sm font-semibold text-[#36506a]">
              Salvar pagamento favorito
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
              <input
                v-model="novoPagamentoNome"
                type="text"
                placeholder="Ex: Cartao Nubank"
                class="px-3 py-2.5 rounded-xl border border-[#d9e7f3] bg-white text-[#12263a] pp-ring-focus"
              />
              <input
                v-model="novoPagamentoDescricao"
                type="text"
                placeholder="Ex: final 1234"
                class="px-3 py-2.5 rounded-xl border border-[#d9e7f3] bg-white text-[#12263a] pp-ring-focus"
              />
            </div>
            <div class="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                @click="salvarPagamentoAtual"
                class="px-4 py-2.5 bg-[#deebf8] hover:bg-[#cfe1f3] text-[#193650] font-semibold rounded-xl"
              >
                Salvar método
              </button>
              <button
                v-if="pagamentoSelecionadoId"
                type="button"
                @click="definirFavorito"
                class="px-4 py-2.5 bg-[#ffe8b3] hover:bg-[#ffdd90] text-[#6b4f1f] font-semibold rounded-xl"
              >
                Marcar favorito
              </button>
            </div>
          </div>
        </div>

        <div class="pp-surface rounded-2xl p-6">
          <label class="flex items-center gap-3 cursor-pointer">
            <input
              v-model="formulario.termos"
              type="checkbox"
              class="w-5 h-5"
            />
            <span class="text-[#36506a]">
              Concordo com os termos e condições de entrega e política de
              privacidade
            </span>
          </label>
        </div>
      </div>

      <div class="lg:col-span-1">
        <div class="pp-surface rounded-2xl p-6 sticky top-24 space-y-6">
          <h2 class="text-2xl font-bold text-[#12263a]">Resumo</h2>

          <div class="space-y-3 max-h-64 overflow-y-auto">
            <div
              v-for="item in carrinho"
              :key="item.id"
              class="flex justify-between items-start pb-3 border-b border-[#e5edf5]"
            >
              <div>
                <p class="font-semibold text-[#193650]">{{ item.nome }}</p>
                <p class="text-sm text-[#5d738b]">{{ item.quantidade }}x</p>
                <p class="text-xs text-[#7d93a9]">
                  Frete: {{ formatarMoeda(item.frete * item.quantidade) }}
                </p>
              </div>
              <p class="font-semibold text-[#1f7ae0]">
                {{ formatarMoeda(item.preco * item.quantidade) }}
              </p>
            </div>
          </div>

          <div class="bg-[#f6fbff] p-4 rounded-xl border border-[#d9e7f3] space-y-2">
            <div class="flex justify-between text-[#193650]">
              <span>Subtotal:</span>
              <span>{{ formatarMoeda(total) }}</span>
            </div>
            <div class="flex justify-between text-[#5d738b] text-sm">
              <span>Fator regional ({{ estadoFrete || 'N/I' }}):</span>
              <span>{{ multiplicadorFrete.toFixed(2) }}x</span>
            </div>
            <div class="flex justify-between text-[#193650]">
              <span>Frete:</span>
              <span>{{ formatarMoeda(frete) }}</span>
            </div>
            <div class="flex justify-between text-[#5d738b] text-sm">
              <span>Previsão:</span>
              <span>{{ previsaoEntregaTexto }}</span>
            </div>
            <div class="flex justify-between text-[#193650]">
              <span v-if="desconto > 0">Desconto:</span>
              <span v-if="desconto > 0" class="text-green-600"
                >-{{ formatarMoeda(desconto) }}</span
              >
            </div>
          </div>

          <div class="bg-gradient-to-r from-[#0f2d4a] to-[#1f7ae0] text-white p-4 rounded-xl">
            <p class="text-sm mb-1 text-[#cfe7ff]">Valor Total</p>
            <p class="text-3xl font-bold">{{ formatarMoeda(totalFinal) }}</p>
          </div>

          <button
            v-if="formulario.termos"
            @click="finalizarCompra"
            :disabled="processando"
            class="w-full bg-[#00a67e] hover:bg-[#008f6c] disabled:opacity-50 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2"
          >
            <span v-if="!processando" class="text-xl">✅</span>
            <span v-else class="text-xl animate-spin">⏳</span>
            {{ processando ? 'Processando...' : 'Finalizar Compra' }}
          </button>
          <button
            v-else
            disabled
            class="w-full bg-[#e7edf4] text-[#7890a7] font-bold py-4 rounded-xl cursor-not-allowed"
          >
            Aceite os termos para continuar
          </button>

          <NuxtLink
            to="/"
            class="block w-full bg-[#deebf8] hover:bg-[#cfe1f3] text-[#193650] font-bold py-3 rounded-xl transition text-center"
          >
            Continuar Comprando
          </NuxtLink>
        </div>
      </div>
    </div>

    <div v-else class="pp-surface rounded-2xl text-center py-16 px-5">
      <div class="text-8xl text-[#9db5ca] mx-auto mb-4">🛒</div>
      <h2 class="text-3xl font-bold text-[#193650] mb-4">
        Seu carrinho está vazio
      </h2>
      <p class="text-[#5d738b] mb-8 text-lg">
        Adicione medicamentos ao carrinho para fazer uma compra.
      </p>
      <NuxtLink
        to="/"
        class="inline-block bg-[#1f7ae0] text-white font-bold py-3 px-8 rounded-xl hover:bg-[#125fba] transition"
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

const { carrinho, total, freteTotal, limparCarrinho } = useCarrinho()
const { buscarCep, buscandoCep, erroCep } = useViaCep()
const { usuario } = useAuth()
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
onMounted(() => {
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
