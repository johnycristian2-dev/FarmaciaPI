<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <!-- Hero Section -->
    <section class="mb-12">
      <div
        class="bg-gradient-to-r from-pastel-200 to-pastel-300 rounded-2xl p-8 md:p-12 text-center"
      >
        <h1 class="text-4xl md:text-5xl font-bold text-pastel-900 mb-4">
          🏥 Bem-vindo à Pills Paradise
        </h1>
        <p class="text-lg text-pastel-800 mb-6 max-w-2xl mx-auto">
          Sua farmácia online de confiança. Medicamentos de qualidade com
          entrega rápida e segura.
        </p>
        <button
          @click="scrollToCatalogo"
          class="bg-gradient-to-r from-pastel-500 to-pastel-600 hover:from-pastel-600 hover:to-pastel-700 text-white font-bold py-3 px-8 rounded-full transition transform hover:scale-105 inline-flex items-center gap-2"
        >
          💊 Explorar Catálogo
        </button>
      </div>
    </section>

    <!-- Filtros e Pesquisa -->
    <section class="mb-8">
      <div class="bg-white rounded-xl shadow-md p-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Busca -->
          <div>
            <label class="block text-pastel-800 font-semibold mb-2"
              >Buscar</label
            >
            <input
              v-model="buscaTermo"
              type="text"
              placeholder="Digite o nome do medicamento..."
              class="w-full px-4 py-2 bg-pastel-50 text-pastel-900 placeholder-pastel-400 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition"
            />
          </div>

          <!-- Categoria -->
          <div>
            <label class="block text-pastel-800 font-semibold mb-2"
              >Categoria</label
            >
            <select
              v-model="categoriaAtiva"
              class="w-full px-4 py-2 bg-pastel-50 text-pastel-900 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition"
            >
              <option value="">Todas as categorias</option>
              <option v-for="cat in categorias" :key="cat" :value="cat">
                {{ cat }}
              </option>
            </select>
          </div>

          <!-- Ordenação -->
          <div>
            <label class="block text-pastel-800 font-semibold mb-2"
              >Ordenar por</label
            >
            <select
              v-model="ordenacao"
              class="w-full px-4 py-2 bg-pastel-50 text-pastel-900 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition"
            >
              <option value="nome">Nome</option>
              <option value="preco-asc">Menor preço</option>
              <option value="preco-desc">Maior preço</option>
              <option value="rating">Avaliação</option>
            </select>
          </div>
        </div>
      </div>
    </section>

    <!-- Resultados -->
    <section ref="catalogoRef">
      <div v-if="produtosFiltrados.length > 0">
        <h2 class="text-3xl font-bold text-pastel-900 mb-8">
          💊 Catálogo de Medicamentos
        </h2>
        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <ProdutoCard
            v-for="produto in produtosFiltrados"
            :key="produto.id"
            :produto="produto"
          />
        </div>
      </div>
      <div v-else class="text-center py-12">
        <div class="text-8xl text-pastel-300 mx-auto mb-4">🔍</div>
        <h3 class="text-2xl font-bold text-pastel-700 mb-2">
          Nenhum produto encontrado
        </h3>
        <p class="text-pastel-600 mb-6">
          Tente ajustar seus filtros ou buscar por outro medicamento.
        </p>
        <button
          @click="limparFiltros"
          class="bg-gradient-to-r from-pastel-500 to-pastel-600 text-white font-bold py-2 px-6 rounded-lg hover:from-pastel-600 hover:to-pastel-700 transition"
        >
          Limpar Filtros
        </button>
      </div>
    </section>

    <!-- Benefícios -->
    <section class="mt-16 pt-12 border-t border-pastel-200">
      <h2 class="text-3xl font-bold text-pastel-900 mb-8 text-center">
        Por que escolher Pills Paradise?
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          class="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition border-l-4 border-pastel-500"
        >
          <div class="text-5xl mb-4">🚚</div>
          <h3 class="text-xl font-bold text-pastel-900 mb-2">Entrega Rápida</h3>
          <p class="text-pastel-700">
            Entregamos seus medicamentos em até 24 horas para as principais
            cidades.
          </p>
        </div>

        <div
          class="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition border-l-4 border-pastel-500"
        >
          <div class="text-5xl mb-4">✅</div>
          <h3 class="text-xl font-bold text-pastel-900 mb-2">100% Seguro</h3>
          <p class="text-pastel-700">
            Todos os produtos são verificados e vêm de fabricantes registrados.
          </p>
        </div>

        <div
          class="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition border-l-4 border-pastel-500"
        >
          <div class="text-5xl mb-4">💰</div>
          <h3 class="text-xl font-bold text-pastel-900 mb-2">Melhor Preço</h3>
          <p class="text-pastel-700">
            Garantimos os melhores preços do mercado com promoções especiais.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useProdutos } from '~/composables/useProdutos'
import { useCarrinho } from '~/composables/useCarrinho'
import { useAvaliacoes } from '~/composables/useAvaliacoes'

const route = useRoute()
const { produtos, getProdutosPorCategoria, getCategorias, buscarProdutos } =
  useProdutos()
const { adicionarAoCarrinho } = useCarrinho()
const { carregarMediasGlobais, mediaAvaliacao } = useAvaliacoes()

const categorias = getCategorias()
const buscaTermo = ref((route.query.busca as string) || '')
const categoriaAtiva = ref('')
const ordenacao = ref('nome')
const catalogoRef = ref<HTMLElement | null>(null)

const produtosFiltrados = computed(() => {
  let resultado = [...produtos.value]

  // Busca
  if (buscaTermo.value) {
    resultado = buscarProdutos(buscaTermo.value)
  }

  // Categoria
  if (categoriaAtiva.value) {
    resultado = resultado.filter((p) => p.categoria === categoriaAtiva.value)
  }

  // Ordenação
  if (ordenacao.value === 'preco-asc') {
    resultado.sort((a, b) => a.preco - b.preco)
  } else if (ordenacao.value === 'preco-desc') {
    resultado.sort((a, b) => b.preco - a.preco)
  } else if (ordenacao.value === 'rating') {
    resultado.sort((a, b) => {
      const rA = mediaAvaliacao(a.id) || a.rating
      const rB = mediaAvaliacao(b.id) || b.rating
      return rB - rA
    })
  } else {
    resultado.sort((a, b) => a.nome.localeCompare(b.nome))
  }

  return resultado
})

const scrollToCatalogo = () => {
  catalogoRef.value?.scrollIntoView({ behavior: 'smooth' })
}

const limparFiltros = () => {
  buscaTermo.value = ''
  categoriaAtiva.value = ''
  ordenacao.value = 'nome'
}

watch(
  () => route.query.busca,
  (novoTermo) => {
    buscaTermo.value = (novoTermo as string) || ''
  },
)

onMounted(async () => {
  carregarMediasGlobais()
  if (route.query.busca) {
    scrollToCatalogo()
  }
})
</script>
