<template>
  <div
    @click="irParaProduto(produto.id)"
    class="reveal-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_22px_50px_-32px_rgba(15,23,42,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-200 hover:shadow-[0_30px_65px_-28px_rgba(15,23,42,0.45)]"
    :style="{ animationDelay: `${delayMs}ms` }"
  >
    <div
      class="relative flex h-56 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,#f0fbf7_0,#eef5f2_45%,#f8fbfa_100%)] p-6"
    >
      <div
        class="absolute left-4 top-4 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-emerald-800"
      >
        {{ produto.categoria }}
      </div>
      <div
        v-if="produto.exigeReceita"
        class="absolute left-4 bottom-4 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-800"
      >
        Receita obrigatória
      </div>
      <img
        :src="imagemProduto"
        :alt="produto.nome"
        class="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        @error="onImageError"
      />
      <div
        v-if="produto.estoque < 10"
        class="absolute right-4 top-4 rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white"
      >
        Estoque baixo
      </div>
    </div>

    <div class="flex flex-grow flex-col p-5">
      <h3 class="mb-1 line-clamp-2 text-lg font-bold text-slate-900">
        {{ produto.nome }}
      </h3>

      <p class="mb-3 line-clamp-2 flex-grow text-sm text-slate-600">
        {{ produto.descricao }}
      </p>

      <div class="mb-4 flex items-center gap-2">
        <div class="flex text-yellow-400">
          <span v-for="i in 5" :key="i">
            <Icon
              :name="
                i <= Math.round(avaliacaoExibida) ? 'star' : 'star-outline'
              "
              size="18"
            />
          </span>
        </div>
        <span class="text-xs text-slate-500"
          >{{ avaliacaoExibida }} ({{ totalAvaliacoesExibidas }})</span
        >
      </div>

      <div
        class="mt-auto flex items-center justify-between border-t border-slate-200 pt-4"
      >
        <div>
          <span class="text-2xl font-extrabold text-slate-900">
            {{ formatarMoeda(produto.preco) }}
          </span>
          <p class="text-xs text-slate-500">
            Frete {{ formatarMoeda(produto.frete) }}
          </p>
        </div>
        <button
          v-if="produto.estoque > 0"
          @click.stop="adicionarAoCarrinho(produto)"
          class="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 font-semibold text-white transition-all duration-200 hover:bg-emerald-800"
        >
          <Icon name="plus" size="18" />
          <span class="hidden sm:inline">Adicionar</span>
        </button>
        <button
          v-else
          disabled
          class="bg-gray-300 text-gray-500 font-semibold py-2 px-4 rounded-lg cursor-not-allowed"
        >
          Indisponível
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCarrinho } from '~/composables/useCarrinho'
import { useAvaliacoes } from '~/composables/useAvaliacoes'
import { formatarMoeda } from '~/utils/formatters'
import {
  getDefaultProductImage,
  resolveProductImage,
} from '~/utils/produtoImagem'

const props = defineProps<{
  produto: any
  delayMs?: number
}>()

const { adicionarAoCarrinho } = useCarrinho()
const { mediaAvaliacao, totalAvaliacoes } = useAvaliacoes()
const router = useRouter()

const avaliacaoExibida = computed(() => {
  const mediaReal = mediaAvaliacao(props.produto.id)
  return mediaReal > 0 ? mediaReal : props.produto.rating
})

const totalAvaliacoesExibidas = computed(() => {
  const totalReal = totalAvaliacoes(props.produto.id)
  return totalReal > 0 ? totalReal : props.produto.recomendacoes
})

const imagemProduto = computed(() => resolveProductImage(props.produto))

const onImageError = (event: Event) => {
  const target = event.target as HTMLImageElement | null
  if (!target) return
  target.src = getDefaultProductImage()
}

const irParaProduto = (id: number) => {
  router.push(`/produto/${id}`)
}

const delayMs = computed(() => props.delayMs ?? 0)
</script>

<style scoped>
.reveal-card {
  animation: cardRise 0.5s ease both;
}

@keyframes cardRise {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>
