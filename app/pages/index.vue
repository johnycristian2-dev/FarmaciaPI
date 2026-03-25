<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <section class="pp-enter rounded-3xl overflow-hidden border border-[#cfe1f0] bg-gradient-to-r from-[#0f2d4a] via-[#1a4d79] to-[#1f7ae0] text-white p-8 md:p-12 mb-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <p class="uppercase tracking-[0.2em] text-xs text-[#b4d8ff] mb-3">Farmacia digital</p>
          <h1 class="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Cuidado confiavel, entrega rapida e compra simples
          </h1>
          <p class="text-[#d2e8ff] max-w-xl mb-6">
            Compre medicamentos e itens de saude com previsao de entrega por CEP,
            acompanhamento de pedidos e suporte especializado.
          </p>
          <div class="flex flex-wrap gap-3">
            <button @click="scrollToCatalogo" class="px-6 py-3 rounded-xl bg-white text-[#0f2d4a] font-bold hover:bg-[#e8f4ff] transition">
              Explorar catalogo
            </button>
            <NuxtLink to="/checkout" class="px-6 py-3 rounded-xl bg-[#00a67e] text-white font-bold hover:bg-[#008f6c] transition">
              Finalizar compra
            </NuxtLink>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-2xl bg-white/10 border border-white/20 p-4">
            <p class="text-2xl font-extrabold">+{{ produtos.length }}</p>
            <p class="text-sm text-[#d2e8ff]">Produtos ativos</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/20 p-4">
            <p class="text-2xl font-extrabold">24h</p>
            <p class="text-sm text-[#d2e8ff]">Janela de envio</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/20 p-4 col-span-2">
            <p class="text-sm text-[#d2e8ff]">Compra protegida, notificacoes por email e status do pedido em tempo real.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="pp-surface rounded-2xl p-5 mb-8 pp-enter">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-semibold text-[#36506a] mb-2">Buscar</label>
          <input
            v-model="buscaTermo"
            type="text"
            placeholder="Ex: dipirona, vitamina, dor"
            class="w-full px-4 py-2.5 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl text-[#12263a] pp-ring-focus"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-[#36506a] mb-2">Categoria</label>
          <select
            v-model="categoriaAtiva"
            class="w-full px-4 py-2.5 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl text-[#12263a] pp-ring-focus"
          >
            <option value="">Todas as categorias</option>
            <option v-for="cat in categorias" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-semibold text-[#36506a] mb-2">Ordenar por</label>
          <select
            v-model="ordenacao"
            class="w-full px-4 py-2.5 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl text-[#12263a] pp-ring-focus"
          >
            <option value="nome">Nome</option>
            <option value="preco-asc">Menor preco</option>
            <option value="preco-desc">Maior preco</option>
            <option value="rating">Avaliacao</option>
            <option value="mais-vendidos">Mais vendidos</option>
            <option value="melhor-avaliados">Melhor avaliados</option>
          </select>
        </div>
      </div>
    </section>

    <section ref="catalogoRef" class="pp-enter">
      <div v-if="produtosFiltrados.length > 0">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <h2 class="text-3xl font-bold text-[#12263a]">Catalogo de Medicamentos</h2>
          <p class="text-sm text-[#5d738b]">{{ produtosFiltrados.length }} resultado(s) encontrados</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <ProdutoCard
            v-for="produto in produtosFiltrados"
            :key="produto.id"
            :produto="produto"
          />
        </div>
      </div>

      <div v-else class="pp-surface rounded-2xl text-center py-14 px-4">
        <div class="text-7xl mb-3">🔎</div>
        <h3 class="text-2xl font-bold text-[#193650] mb-2">Nenhum produto encontrado</h3>
        <p class="text-[#5d738b] mb-6">Ajuste sua busca ou remova filtros para visualizar mais itens.</p>
        <button @click="limparFiltros" class="px-6 py-3 rounded-xl bg-[#1f7ae0] hover:bg-[#125fba] text-white font-bold transition">
          Limpar filtros
        </button>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
      <div class="pp-surface rounded-2xl p-5">
        <p class="text-2xl mb-2">🚚</p>
        <h3 class="font-bold text-[#12263a] mb-1">Entrega inteligente</h3>
        <p class="text-sm text-[#5d738b]">Calculo dinamico de frete com previsao por CEP e regiao.</p>
      </div>
      <div class="pp-surface rounded-2xl p-5">
        <p class="text-2xl mb-2">🔒</p>
        <h3 class="font-bold text-[#12263a] mb-1">Checkout seguro</h3>
        <p class="text-sm text-[#5d738b]">Fluxo de compra com salvamento de endereco e pagamento favorito.</p>
      </div>
      <div class="pp-surface rounded-2xl p-5">
        <p class="text-2xl mb-2">📦</p>
        <h3 class="font-bold text-[#12263a] mb-1">Rastreio transparente</h3>
        <p class="text-sm text-[#5d738b]">Acompanhe status e historico dos pedidos em tempo real.</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useProdutos } from '~/composables/useProdutos'
import { useCarrinho } from '~/composables/useCarrinho'
import { useAvaliacoes } from '~/composables/useAvaliacoes'

const route = useRoute()
const { produtos, getCategorias, buscarProdutos, carregarProdutos } =
  useProdutos()
const { adicionarAoCarrinho } = useCarrinho()
const { carregarMediasGlobais, mediaAvaliacao } = useAvaliacoes()

const categorias = computed(() => getCategorias())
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
  } else if (ordenacao.value === 'mais-vendidos') {
    resultado.sort((a, b) => b.vendas - a.vendas)
  } else if (ordenacao.value === 'melhor-avaliados') {
    resultado.sort((a, b) => {
      const rA = mediaAvaliacao(a.id) || a.rating
      const rB = mediaAvaliacao(b.id) || b.rating
      if (rB !== rA) return rB - rA
      return b.recomendacoes - a.recomendacoes
    })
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
  await carregarProdutos()
  carregarMediasGlobais()
  if (route.query.busca) {
    scrollToCatalogo()
  }
})
</script>
