<template>
  <div
    @click="irParaProduto(produto.id)"
    class="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:scale-105 h-full flex flex-col"
  >
    <div
      class="bg-gradient-to-br from-slate-50 via-white to-pastel-100 h-48 flex items-center justify-center relative overflow-hidden p-6"
    >
      <img
        :src="imagemProduto"
        :alt="produto.nome"
        class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        @error="onImageError"
      />
      <div
        v-if="produto.estoque < 10"
        class="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full"
      >
        Estoque baixo
      </div>
    </div>

    <!-- Conteúdo -->
    <div class="p-4 flex flex-col flex-grow">
      <!-- Categoria Badge -->
      <span
        class="inline-block bg-pastel-200 text-pastel-800 text-xs font-semibold px-3 py-1 rounded-full w-fit mb-2"
      >
        {{ produto.categoria }}
      </span>

      <!-- Nome -->
      <h3 class="font-bold text-lg text-pastel-900 mb-1 line-clamp-2">
        {{ produto.nome }}
      </h3>

      <!-- Descrição -->
      <p class="text-pastel-700 text-sm mb-3 line-clamp-2 flex-grow">
        {{ produto.descricao }}
      </p>

      <!-- Rating -->
      <div class="flex items-center gap-2 mb-3">
        <div class="flex text-yellow-400 text-lg">
          <span v-for="i in 5" :key="i">
            {{ i <= Math.round(avaliacaoExibida) ? '⭐' : '☆' }}
          </span>
        </div>
        <span class="text-xs text-pastel-600"
          >{{ avaliacaoExibida }} ({{ totalAvaliacoesExibidas }})</span
        >
      </div>

      <!-- Preço e Botão -->
      <div
        class="flex items-center justify-between mt-auto pt-3 border-t border-pastel-200"
      >
        <div>
          <span class="text-2xl font-bold text-pastel-600">
            {{ formatarMoeda(produto.preco) }}
          </span>
          <p class="text-xs text-pastel-500">
            Frete {{ formatarMoeda(produto.frete) }}
          </p>
        </div>
        <button
          v-if="produto.estoque > 0"
          @click.stop="adicionarAoCarrinho(produto)"
          class="bg-gradient-to-r from-pastel-500 to-pastel-600 hover:from-pastel-600 hover:to-pastel-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center gap-2 w-fit"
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
</script>
