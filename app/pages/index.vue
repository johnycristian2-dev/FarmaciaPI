<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <section
      class="hero-shell relative overflow-hidden rounded-[2rem] border border-emerald-100 bg-white px-6 py-12 shadow-[0_35px_80px_-35px_rgba(15,23,42,0.4)] md:px-10 md:py-16"
    >
      <div class="hero-mesh absolute inset-0"></div>
      <div class="relative grid items-center gap-8 lg:grid-cols-2">
        <div class="space-y-6 reveal-up">
          <p
            class="inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-teal-800"
          >
            ENTREGA RAPIDA E SEGURA
          </p>
          <h1
            class="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl"
          >
            Sua farmácia online com experiência de marketplace premium
          </h1>
          <p class="max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            Compre medicamentos e itens de cuidado pessoal com curadoria,
            navegação intuitiva e transparência total em preço, frete e prazo.
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <button
              @click="scrollToCatalogo"
              class="hero-cta inline-flex items-center gap-2 rounded-full bg-[#12395b] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#0f2e49]"
            >
              <Icon name="shopping" size="18" />
              <span>Explorar catálogo</span>
            </button>
            <NuxtLink
              to="/sobre"
              class="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
            >
              <Icon name="information" size="18" />
              <span>Conhecer a loja</span>
            </NuxtLink>
          </div>
        </div>

        <div class="grid gap-4 reveal-up" style="animation-delay: 0.12s">
          <div
            class="rounded-3xl border border-slate-200 bg-[#12395b] p-6 text-white"
          >
            <p class="text-xs uppercase tracking-[0.14em] text-slate-300">
              Pedidos processados
            </p>
            <p class="mt-2 text-4xl font-extrabold">+12.500</p>
            <p class="mt-2 text-sm text-slate-300">
              Crescimento de 31% no último trimestre
            </p>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="rounded-2xl border border-slate-200 bg-white p-4">
              <p class="text-xs uppercase tracking-[0.1em] text-slate-500">
                Prazo medio
              </p>
              <p class="mt-1 text-2xl font-bold text-slate-900">24h</p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-4">
              <p class="text-xs uppercase tracking-[0.1em] text-slate-500">
                Avaliacao
              </p>
              <p class="mt-1 text-2xl font-bold text-slate-900">4.9/5</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section
      class="filter-shell mt-10 overflow-hidden rounded-[2rem] border border-teal-100/70 bg-gradient-to-r from-white to-sky-50/35 p-4 shadow-[0_30px_70px_-44px_rgba(15,23,42,0.42)] md:p-6"
    >
      <div class="filter-glow"></div>
      <div
        class="relative grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-[1.2fr_1fr_1fr_auto] xl:items-end"
      >
        <div class="filter-field" style="animation-delay: 0.02s">
          <label
            class="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600"
          >
            <Icon name="magnify" size="14" />
            <span>Buscar</span>
          </label>
          <input
            v-model="buscaTermo"
            type="text"
            placeholder="Digite o nome do medicamento"
            class="field-input w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-800 outline-none"
          />
        </div>

        <div class="filter-field" style="animation-delay: 0.08s">
          <label
            class="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600"
          >
            <Icon name="tag" size="14" />
            <span>Categoria</span>
          </label>
          <select
            v-model="categoriaAtiva"
            class="field-input w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-800 outline-none"
          >
            <option value="">Todas as categorias</option>
            <option v-for="cat in categorias" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <div class="filter-field" style="animation-delay: 0.14s">
          <label
            class="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600"
          >
            <Icon name="sort" size="14" />
            <span>Ordenar</span>
          </label>
          <select
            v-model="ordenacao"
            class="field-input w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-800 outline-none"
          >
            <option value="nome">Nome</option>
            <option value="preco-asc">Menor preco</option>
            <option value="preco-desc">Maior preco</option>
            <option value="rating">Avaliacao</option>
            <option value="mais-vendidos">Mais vendidos</option>
            <option value="melhor-avaliados">Melhor avaliados</option>
          </select>
        </div>

        <div class="filter-field xl:pb-[1px]" style="animation-delay: 0.2s">
          <button
            @click="limparFiltros"
            class="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-700 md:w-auto"
          >
            <Icon name="filter-remove" size="16" />
            <span>Limpar filtros</span>
          </button>
        </div>
      </div>

      <div
        class="relative mt-4 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-3 text-xs text-slate-500"
      >
        <p>
          <strong class="text-slate-700">{{ produtosFiltrados.length }}</strong>
          itens no resultado atual
        </p>
        <span
          class="rounded-full bg-teal-100 px-3 py-1 font-semibold text-teal-800"
        >
          Busca em tempo real
        </span>
      </div>
    </section>

    <section ref="catalogoRef" class="mt-10">
      <div v-if="produtosFiltrados.length > 0">
        <div class="mb-6 flex items-end justify-between gap-3">
          <div>
            <h2 class="text-3xl font-bold tracking-tight text-slate-900">
              Catálogo de medicamentos
            </h2>
            <p class="text-sm text-slate-500">
              {{ produtosFiltrados.length }} itens encontrados
            </p>
          </div>
        </div>
        <div
          class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <ProdutoCard
            v-for="(produto, index) in produtosFiltrados"
            :key="produto.id"
            :produto="produto"
            :delay-ms="(index % 8) * 45"
          />
        </div>
      </div>
      <div v-else class="surface-panel rounded-3xl p-10 text-center">
        <h3 class="text-2xl font-bold text-slate-800">
          Nenhum produto encontrado
        </h3>
        <p class="mt-2 text-slate-600">
          Ajuste os filtros ou use outro termo de busca.
        </p>
        <button
          @click="limparFiltros"
          class="mt-5 rounded-full bg-[#12395b] px-6 py-2.5 font-semibold text-white transition hover:bg-[#0f2e49]"
        >
          Limpar filtros
        </button>
      </div>
    </section>

    <section
      class="mt-16 grid gap-4 border-t border-slate-200 pt-10 md:grid-cols-3"
    >
      <article class="surface-panel rounded-2xl p-5">
        <h3 class="text-xl font-bold text-slate-900">Entrega inteligente</h3>
        <p class="mt-2 text-sm text-slate-600">
          Simulacao regional de frete e prazo com rastreio de pedido em tempo
          real.
        </p>
      </article>
      <article
        class="surface-panel rounded-2xl p-5"
        style="animation-delay: 0.08s"
      >
        <h3 class="text-xl font-bold text-slate-900">Catálogo verificado</h3>
        <p class="mt-2 text-sm text-slate-600">
          Produtos com informacoes claras, imagens confiaveis e avaliação de
          clientes.
        </p>
      </article>
      <article
        class="surface-panel rounded-2xl p-5"
        style="animation-delay: 0.16s"
      >
        <h3 class="text-xl font-bold text-slate-900">Checkout seguro</h3>
        <p class="mt-2 text-sm text-slate-600">
          Fluxo otimizado com CEP automático, resumo transparente e confirmação
          imediata.
        </p>
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useProdutos } from '~/composables/useProdutos'
import { useAvaliacoes } from '~/composables/useAvaliacoes'

const route = useRoute()
const { produtos, getCategorias, buscarProdutos, carregarProdutos } =
  useProdutos()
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

<style scoped>
.hero-shell {
  animation: heroRise 0.7s ease both;
}

.filter-shell {
  position: relative;
  animation: filterRise 0.55s ease both;
}

.filter-glow {
  position: absolute;
  right: 4%;
  top: -36px;
  height: 90px;
  width: 200px;
  border-radius: 999px;
  background: radial-gradient(circle, rgba(15, 118, 110, 0.2), transparent 70%);
  filter: blur(14px);
  pointer-events: none;
}

.filter-field {
  animation: fieldRise 0.45s ease both;
}

.field-input {
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.field-input:focus {
  border-color: #0f766e;
  box-shadow: 0 0 0 4px rgba(15, 118, 110, 0.14);
  transform: translateY(-1px);
}

.hero-cta {
  animation: ctaPulse 3.2s ease-in-out infinite;
}

.hero-mesh {
  background:
    radial-gradient(
      circle at 18% 20%,
      rgba(15, 118, 110, 0.14),
      transparent 38%
    ),
    radial-gradient(circle at 84% 10%, rgba(15, 23, 42, 0.08), transparent 40%),
    linear-gradient(120deg, rgba(255, 255, 255, 0.95), rgba(247, 250, 248, 0.9));
}

@keyframes heroRise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes ctaPulse {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(15, 23, 42, 0);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(15, 23, 42, 0.08);
  }
}

@keyframes filterRise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fieldRise {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-cta,
  .filter-shell,
  .filter-field {
    animation: none;
  }

  .field-input {
    transition: none;
  }
}
</style>
