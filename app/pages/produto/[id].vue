<template>
  <div class="produto-page mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
    <div v-if="produto" class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <div
        class="bg-gradient-to-br from-slate-50 via-white to-pastel-100 rounded-2xl p-10 flex items-center justify-center h-96"
      >
        <div class="w-full text-center">
          <img
            :src="imagemProduto"
            :alt="produto.nome"
            class="mx-auto mb-6 h-72 w-full max-w-sm object-contain"
            @error="onImageError"
          />
          <div
            v-if="imagensProduto.length > 1"
            class="mb-4 flex justify-center gap-2 overflow-x-auto pb-1"
          >
            <button
              v-for="(imagem, index) in imagensProduto"
              :key="`${imagem}-${index}`"
              type="button"
              @click="selecionarImagem(imagem)"
              class="rounded-lg bg-white p-1 ring-1"
              :class="
                imagem === imagemProduto
                  ? 'ring-pastel-600'
                  : 'ring-pastel-200 hover:ring-pastel-400'
              "
            >
              <img
                :src="imagem"
                :alt="`${produto.nome} - foto ${index + 1}`"
                class="h-14 w-14 rounded-md object-contain"
                @error="onImageError"
              />
            </button>
          </div>
          <span
            class="inline-block bg-pastel-200 text-pastel-800 text-sm font-semibold px-4 py-2 rounded-full"
          >
            {{ produto.categoria }}
          </span>
          <span
            v-if="produto.exigeReceita"
            class="ml-2 inline-block rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800"
          >
            Receita obrigatória
          </span>
        </div>
      </div>

      <!-- Detalhes -->
      <div class="flex flex-col justify-center space-y-6">
        <!-- Nome e Rating -->
        <div>
          <h1 class="text-4xl font-bold text-pastel-900 mb-4">
            {{ produto.nome }}
          </h1>
          <div class="flex items-center gap-4 mb-4">
            <div class="flex text-yellow-400">
              <span v-for="i in 5" :key="i">
                <Icon
                  :name="
                    i <= Math.round(produto.rating) ? 'star' : 'star-outline'
                  "
                  size="22"
                />
              </span>
            </div>
            <span class="text-pastel-700 font-semibold">
              {{ produto.rating }} de 5
              {{ produto.recomendacoes }} recomendações
            </span>
          </div>
        </div>

        <!-- Descrição -->
        <div>
          <p class="text-lg text-pastel-700 mb-4">{{ produto.descricao }}</p>
          <div
            class="p-4 rounded-lg border-l-4"
            :class="
              produto.exigeReceita
                ? 'bg-amber-50 border-amber-500'
                : 'bg-pastel-50 border-pastel-500'
            "
          >
            <p class="flex items-start gap-2 text-pastel-700 text-sm">
              <Icon name="information" size="18" class="mt-0.5 flex-shrink-0" />
              <span v-if="produto.exigeReceita">
                Este medicamento exige receita médica. Envie o documento no
                checkout para a equipe validar antes da separação.
              </span>
              <span v-else>
                Este medicamento não necessita de prescrição médica, mas
                consulte um profissional se tiver dúvidas.
              </span>
            </p>
          </div>
        </div>

        <div
          class="bg-white border-2 border-pastel-200 rounded-xl p-4 space-y-2"
        >
          <h3 class="flex items-center gap-2 font-bold text-pastel-900">
            <Icon name="information" size="18" />
            <span>Informações do produto</span>
          </h3>
          <p class="text-sm text-pastel-700">
            <span class="font-semibold">Indicação:</span>
            {{ informacoesProduto.indicacao }}
          </p>
          <p class="text-sm text-pastel-700">
            <span class="font-semibold">Composição base:</span>
            {{ informacoesProduto.composicao }}
          </p>
          <p class="text-sm text-pastel-700">
            <span class="font-semibold">Como usar:</span>
            {{ informacoesProduto.uso }}
          </p>
          <p class="text-sm text-pastel-700">
            <span class="font-semibold">Cuidados:</span>
            {{ informacoesProduto.cuidados }}
          </p>
        </div>

        <div class="flex items-center gap-4 p-4 bg-pastel-100 rounded-lg">
          <span
            class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-pastel-700 shadow-sm"
          >
            <Icon name="package-variant" size="20" />
          </span>
          <div>
            <p class="font-bold text-pastel-900">
              {{ produto.estoque }} unidades em estoque
            </p>
          </div>
        </div>

        <!-- Preço -->
        <div
          class="text-center bg-gradient-to-r from-pastel-200 to-pastel-300 p-6 rounded-xl"
        >
          <p class="text-pastel-700 text-sm mb-2">Preço por unidade</p>
          <p class="text-5xl font-bold text-pastel-600">
            {{ formatarMoeda(produto.preco) }}
          </p>
          <p class="text-sm text-pastel-700 mt-2">
            Frete por unidade: {{ formatarMoeda(produto.frete) }}
          </p>
        </div>

        <div class="bg-white rounded-xl border-2 border-pastel-200 p-4">
          <p class="mb-2 flex items-center gap-2 font-bold text-pastel-900">
            <Icon name="truck" size="18" />
            <span>Calcular frete</span>
          </p>
          <div class="flex gap-2">
            <input
              v-model="cepFrete"
              type="text"
              maxlength="9"
              placeholder="Digite seu CEP"
              class="flex-1 px-3 py-2 border border-pastel-300 rounded-lg focus:outline-none focus:border-pastel-500"
            />
            <button
              type="button"
              @click="calcularFreteProduto"
              :disabled="buscandoCep"
              class="px-4 py-2 bg-pastel-500 hover:bg-pastel-600 disabled:opacity-50 text-white rounded-lg font-semibold transition"
            >
              {{ buscandoCep ? '...' : 'Calcular' }}
            </button>
          </div>

          <p v-if="erroCep" class="text-red-500 text-sm mt-2">{{ erroCep }}</p>

          <div
            v-if="freteCalculado !== null && enderecoFrete"
            class="mt-3 bg-pastel-50 border border-pastel-200 rounded-lg p-3 text-sm text-pastel-800"
          >
            <p>
              Frete estimado para {{ enderecoFrete.localidade }} -
              {{ enderecoFrete.uf }}:
              <span class="font-bold text-pastel-900">{{
                formatarMoeda(freteCalculado)
              }}</span>
            </p>
            <p>
              Prazo estimado:
              <span class="font-semibold">{{ prazoEntregaDias }} dia(s)</span>
              (até {{ dataEntregaEstimada }})
            </p>
          </div>
        </div>

        <div class="flex flex-col gap-3">
          <div class="flex items-center gap-4">
            <label class="text-pastel-800 font-semibold">Quantidade:</label>
            <div
              class="flex items-center border-2 border-pastel-300 rounded-lg"
            >
              <button
                @click="quantidade = Math.max(1, quantidade - 1)"
                class="px-4 py-2 hover:bg-pastel-100 transition"
              >
                <Icon name="minus" size="18" />
              </button>
              <input
                v-model.number="quantidade"
                type="number"
                min="1"
                :max="produto.estoque"
                class="w-16 text-center border-l-2 border-r-2 border-pastel-300 focus:outline-none text-pastel-900"
              />
              <button
                @click="quantidade = Math.min(produto.estoque, quantidade + 1)"
                class="px-4 py-2 hover:bg-pastel-100 transition"
              >
                <Icon name="plus" size="18" />
              </button>
            </div>
          </div>

          <button
            v-if="produto.estoque > 0"
            @click="adicionarAoCarrinhoCompleto"
            class="w-full bg-gradient-to-r from-pastel-500 to-pastel-600 hover:from-pastel-600 hover:to-pastel-700 text-white font-bold py-4 rounded-lg transition transform hover:scale-105 flex items-center justify-center gap-3 text-lg"
          >
            <Icon name="shopping-cart" size="20" />
            <span>Adicionar ao Carrinho</span>
          </button>
          <button
            v-else
            disabled
            class="w-full bg-gray-300 text-gray-500 font-bold py-4 rounded-lg cursor-not-allowed"
          >
            Indisponível
          </button>

          <button
            @click="voltarAoCatalogo"
            class="w-full bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-bold py-3 rounded-lg transition"
          >
            Voltar ao Catálogo
          </button>
        </div>
      </div>
    </div>

    <!-- Relacionados -->
    <section
      v-if="produtosRelacionados.length > 0"
      class="my-16 border-t border-pastel-300 pt-12"
    >
      <h2 class="text-3xl font-bold text-pastel-900 mb-8">
        Produtos Relacionados
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProdutoCard
          v-for="p in produtosRelacionados"
          :key="p.id"
          :produto="p"
        />
      </div>
    </section>

    <!-- Avaliações -->
    <section v-if="produto" class="my-16 border-t border-pastel-300 pt-12">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Resumo -->
        <div class="bg-pastel-50 rounded-xl p-6">
          <h3 class="text-2xl font-bold text-pastel-900 mb-6">Avaliações</h3>

          <div class="text-center mb-6">
            <div class="text-5xl font-bold text-pastel-600 mb-2">
              {{ mediaAvaliacao }}
            </div>
            <div class="flex justify-center text-yellow-400 mb-2">
              <span v-for="i in 5" :key="i">
                <Icon
                  :name="
                    i <= Math.round(mediaAvaliacao) ? 'star' : 'star-outline'
                  "
                  size="18"
                />
              </span>
            </div>
            <p class="text-pastel-700 text-sm">
              Baseado em {{ avaliacoesProduto.length }} avaliações
            </p>
          </div>

          <!-- Distribuição -->
          <div class="space-y-2">
            <div
              v-for="rating in [5, 4, 3, 2, 1]"
              :key="rating"
              class="flex items-center gap-2"
            >
              <span class="text-sm w-6">{{ rating }}</span>
              <div class="flex-1 bg-pastel-200 rounded-full h-2">
                <div
                  class="bg-yellow-400 h-full rounded-full"
                  :style="{
                    width: `${(countByRating(rating) / avaliacoesProduto.length) * 100}%`,
                  }"
                ></div>
              </div>
              <span class="text-sm text-pastel-600 w-8 text-right">{{
                countByRating(rating)
              }}</span>
            </div>
          </div>

          <!-- Botão para Avaliar -->
          <button
            @click="mostraFormularioAvaliacao = !mostraFormularioAvaliacao"
            class="w-full mt-6 bg-pastel-500 hover:bg-pastel-600 text-white font-bold py-2 rounded-lg transition"
          >
            Deixar avaliação
          </button>
        </div>

        <!-- Formulário de Avaliação -->
        <div
          v-if="mostraFormularioAvaliacao"
          class="col-span-1 lg:col-span-2 bg-white rounded-xl shadow-md p-6"
        >
          <h4 class="text-xl font-bold text-pastel-900 mb-4">Sua Avaliação</h4>

          <form @submit.prevent="enviarAvaliacao" class="space-y-4">
            <!-- Nome -->
            <div>
              <label class="block text-pastel-800 font-semibold mb-2"
                >Seu Nome</label
              >
              <input
                v-model="formularioAvaliacao.usuario"
                type="text"
                placeholder="Seu nome"
                class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 bg-pastel-50"
              />
            </div>

            <!-- Rating -->
            <div>
              <label class="block text-pastel-800 font-semibold mb-2"
                >Nota</label
              >
              <div class="flex gap-2">
                <button
                  v-for="i in 5"
                  :key="i"
                  type="button"
                  @click="formularioAvaliacao.rating = i"
                  class="transition hover:scale-110"
                  :class="{ 'opacity-50': i > formularioAvaliacao.rating }"
                >
                  <Icon name="star" size="28" class="text-yellow-400" />
                </button>
              </div>
            </div>

            <!-- Título -->
            <div>
              <label class="block text-pastel-800 font-semibold mb-2"
                >Título</label
              >
              <input
                v-model="formularioAvaliacao.titulo"
                type="text"
                placeholder="Resumo da sua avaliação"
                class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 bg-pastel-50"
              />
            </div>

            <!-- Comentário -->
            <div>
              <label class="block text-pastel-800 font-semibold mb-2"
                >Comentário</label
              >
              <textarea
                v-model="formularioAvaliacao.comentario"
                placeholder="Compartilhe sua experiência com este medicamento..."
                rows="4"
                class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 bg-pastel-50"
              ></textarea>
            </div>

            <!-- Botões -->
            <div class="flex gap-2">
              <button
                type="submit"
                class="flex-1 bg-pastel-500 hover:bg-pastel-600 text-white font-bold py-2 rounded-lg transition"
              >
                Enviar Avaliação
              </button>
              <button
                type="button"
                @click="mostraFormularioAvaliacao = false"
                class="flex-1 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-bold py-2 rounded-lg transition"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>

        <!-- Lista de Avaliações -->
        <div v-else class="col-span-1 lg:col-span-2 space-y-4">
          <div v-if="avaliacoesProduto.length > 0">
            <div
              v-for="avaliacao in avaliacoesProduto"
              :key="avaliacao.id"
              class="bg-white rounded-lg p-4 border border-pastel-200"
            >
              <div class="flex items-start justify-between mb-2">
                <div>
                  <p class="font-bold text-pastel-900">
                    {{ avaliacao.usuario }}
                  </p>
                  <p class="text-sm text-pastel-600">{{ avaliacao.data }}</p>
                </div>
                <div class="text-yellow-400">
                  <span v-for="i in 5" :key="i">
                    <Icon
                      :name="i <= avaliacao.rating ? 'star' : 'star-outline'"
                      size="16"
                    />
                  </span>
                </div>
              </div>
              <p class="font-semibold text-pastel-900 mb-1">
                {{ avaliacao.titulo }}
              </p>
              <p class="text-pastel-700 text-sm mb-3">
                {{ avaliacao.comentario }}
              </p>
              <button class="text-xs text-pastel-600 hover:text-pastel-700">
                👍 Útil ({{ avaliacao.util }})
              </button>
            </div>
          </div>
          <div v-else class="text-center py-8 text-pastel-600">
            <p>Nenhuma avaliação ainda. Seja o primeiro a avaliar!</p>
          </div>
        </div>
      </div>
    </section>

    <div v-else class="text-center py-12">
      <div class="mb-4 flex justify-center text-pastel-500">
        <Icon name="alert-circle" size="52" />
      </div>
      <h1 class="text-3xl font-bold text-pastel-700 mb-2">
        Produto não encontrado
      </h1>
      <p class="text-pastel-600 mb-6">
        Desculpe, o medicamento que você procura não está disponível.
      </p>
      <NuxtLink
        to="/"
        class="inline-block bg-gradient-to-r from-pastel-500 to-pastel-600 text-white font-bold py-3 px-8 rounded-lg hover:from-pastel-600 hover:to-pastel-700 transition"
      >
        Voltar ao Catálogo
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProdutos } from '~/composables/useProdutos'
import { useCarrinho } from '~/composables/useCarrinho'
import { useAvaliacoes } from '~/composables/useAvaliacoes'
import { useViaCep } from '~/composables/useViaCep'
import { formatarMoeda } from '~/utils/formatters'
import {
  getDefaultProductImage,
  resolveProductImage,
  resolveProductImages,
} from '~/utils/produtoImagem'

const route = useRoute()
const router = useRouter()
const { getProdutoById, getProdutosPorCategoria, carregarProdutos } =
  useProdutos()
const { adicionarAoCarrinho } = useCarrinho()
const { buscarCep, buscandoCep, erroCep } = useViaCep()
const {
  getAvaliacoesPorProduto,
  carregarAvaliacoes,
  adicionarAvaliacao,
  mediaAvaliacao: getMediaAvaliacao,
} = useAvaliacoes()

const quantidade = ref(1)
const cepFrete = ref('')
const freteCalculado = ref<number | null>(null)
const prazoEntregaDias = ref<number | null>(null)
const enderecoFrete = ref<{
  localidade: string
  uf: string
} | null>(null)
const mostraFormularioAvaliacao = ref(false)
const imagemSelecionada = ref('')
const produtoId = computed(() => Number(route.params.id))
const produto = computed(() => getProdutoById(produtoId.value))
const imagensProduto = computed<string[]>(() =>
  produto.value
    ? resolveProductImages(produto.value).filter(
        (item): item is string => typeof item === 'string' && item.length > 0,
      )
    : [getDefaultProductImage()],
)
const imagemProduto = computed(
  () =>
    imagemSelecionada.value ||
    (produto.value
      ? resolveProductImage(produto.value)
      : getDefaultProductImage()),
)
const avaliacoesProduto = computed(() =>
  getAvaliacoesPorProduto(produtoId.value),
)
const mediaAvaliacao = computed(() => getMediaAvaliacao(produtoId.value))

const onImageError = (event: Event) => {
  const target = event.target as HTMLImageElement | null
  if (!target) return
  target.src = getDefaultProductImage()
}

const selecionarImagem = (imagem: string) => {
  imagemSelecionada.value = imagem
}

const formularioAvaliacao = ref({
  usuario: '',
  rating: 5,
  titulo: '',
  comentario: '',
})

watch(cepFrete, (val) => {
  const digits = val.replace(/\D/g, '').slice(0, 8)
  cepFrete.value =
    digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits
})

const dataEntregaEstimada = computed(() => {
  if (!prazoEntregaDias.value) return ''
  const data = new Date()
  data.setDate(data.getDate() + prazoEntregaDias.value)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(data)
})

const calcularFreteProduto = async () => {
  if (!produto.value) return

  const endereco = await buscarCep(cepFrete.value)
  if (!endereco) {
    freteCalculado.value = null
    prazoEntregaDias.value = null
    enderecoFrete.value = null
    return
  }

  enderecoFrete.value = {
    localidade: endereco.localidade,
    uf: endereco.uf,
  }

  const multiplicadorUf: Record<string, number> = {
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

  const fatorUf = multiplicadorUf[endereco.uf] || 1.25
  const cepLimpo = cepFrete.value.replace(/\D/g, '')
  const prefixo = cepLimpo ? Number(cepLimpo[0]) : 0
  const fatorCep =
    prefixo <= 2 ? 1 : prefixo <= 5 ? 1.08 : prefixo <= 7 ? 1.15 : 1.25
  const fator = Number((fatorUf * fatorCep).toFixed(2))
  const freteBase = produto.value.frete
  const frete = Math.max(3.5, Number((freteBase * fator).toFixed(2)))
  freteCalculado.value = frete

  if (fator <= 1.1) prazoEntregaDias.value = 1
  else if (fator <= 1.25) prazoEntregaDias.value = 2
  else if (fator <= 1.45) prazoEntregaDias.value = 3
  else prazoEntregaDias.value = 4
}

const informacoesProduto = computed(() => {
  if (!produto.value) {
    return {
      indicacao: '',
      composicao: '',
      uso: '',
      cuidados: '',
    }
  }

  const porCategoria: Record<string, any> = {
    Analgésicos: {
      indicacao: 'Dores leves a moderadas e estados febris.',
      composicao: 'Princípios ativos analgésicos em concentração oral.',
      uso: 'Tomar conforme orientação da bula, com água.',
      cuidados: 'Não exceder a dose diária recomendada.',
    },
    Vitaminas: {
      indicacao: 'Suporte nutricional e imunidade.',
      composicao: 'Vitaminas e minerais de suporte metabólico.',
      uso: 'Uso diário, preferencialmente após refeição.',
      cuidados: 'Manter fora do alcance de crianças.',
    },
    'Anti-inflamatórios': {
      indicacao: 'Inflamações e dores musculares/articulares.',
      composicao: 'Anti-inflamatório não esteroidal em dose oral.',
      uso: 'Utilizar no menor tempo possível para controle dos sintomas.',
      cuidados: 'Evitar uso prolongado sem orientação médica.',
    },
  }

  return (
    porCategoria[produto.value.categoria] || {
      indicacao: 'Uso de suporte para sintomas comuns da categoria.',
      composicao: 'Composição detalhada disponível na embalagem.',
      uso: 'Seguir orientações de bula e profissional de saúde.',
      cuidados: 'Suspender o uso em caso de reação adversa.',
    }
  )
})

const produtosRelacionados = computed(() => {
  if (!produto.value) return []
  const produtoAtual = produto.value
  return getProdutosPorCategoria(produtoAtual.categoria)
    .filter((p) => p.id !== produtoAtual.id)
    .slice(0, 4)
})

const countByRating = (rating: number) => {
  return avaliacoesProduto.value.filter((a) => a.rating === rating).length
}

const enviarAvaliacao = async () => {
  if (
    !formularioAvaliacao.value.usuario ||
    !formularioAvaliacao.value.comentario
  ) {
    alert('Por favor, preencha todos os campos')
    return
  }

  if (produto.value) {
    try {
      await adicionarAvaliacao(produto.value.id, {
        ...formularioAvaliacao.value,
        avatar: 'U',
      })
      formularioAvaliacao.value = {
        usuario: '',
        rating: 5,
        titulo: '',
        comentario: '',
      }
      mostraFormularioAvaliacao.value = false
      alert('Avaliação enviada com sucesso.')
    } catch (e: any) {
      alert(e?.data?.message || e?.message || 'Erro ao enviar avaliação')
    }
  }
}

const adicionarAoCarrinhoCompleto = () => {
  if (produto.value) {
    adicionarAoCarrinho(produto.value, quantidade.value)
    alert(`${quantidade.value}x ${produto.value.nome} adicionado ao carrinho!`)
    quantidade.value = 1
  }
}

const voltarAoCatalogo = () => {
  router.push('/')
}

onMounted(async () => {
  await carregarProdutos()
  imagemSelecionada.value = imagensProduto.value[0] || getDefaultProductImage()
  carregarAvaliacoes(produtoId.value)
})

watch(produtoId, async (novoId) => {
  await carregarProdutos()
  imagemSelecionada.value = imagensProduto.value[0] || getDefaultProductImage()
  carregarAvaliacoes(novoId)
})

watch(
  imagensProduto,
  (novasImagens) => {
    if (!novasImagens.includes(imagemSelecionada.value)) {
      imagemSelecionada.value = novasImagens[0] || getDefaultProductImage()
    }
  },
  { immediate: true },
)
</script>

<style scoped>
.produto-page {
  animation: revealProduct 0.55s ease both;
}

.produto-page :deep(.bg-pastel-50),
.produto-page :deep(.bg-pastel-100),
.produto-page :deep(.bg-pastel-200),
.produto-page :deep(.bg-pastel-300) {
  background-color: #f4f8f5 !important;
}

.produto-page :deep(.bg-white) {
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 18px 45px -34px rgba(15, 23, 42, 0.35);
}

.produto-page :deep(.text-pastel-900) {
  color: #111827 !important;
}

.produto-page :deep(.text-pastel-800),
.produto-page :deep(.text-pastel-700),
.produto-page :deep(.text-pastel-600) {
  color: #374151 !important;
}

.produto-page :deep(.from-pastel-500),
.produto-page :deep(.from-pastel-600) {
  --tw-gradient-from: #047857 var(--tw-gradient-from-position) !important;
}

.produto-page :deep(.to-pastel-600),
.produto-page :deep(.to-pastel-700) {
  --tw-gradient-to: #065f46 var(--tw-gradient-to-position) !important;
}

.produto-page :deep(button) {
  transition: all 0.2s ease;
}

.produto-page :deep(button:hover:not(:disabled)) {
  transform: translateY(-1px);
}

@keyframes revealProduct {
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
