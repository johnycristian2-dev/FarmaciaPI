<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div v-if="produto" class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <!-- Imagem -->
      <div
        class="bg-gradient-to-br from-pastel-100 to-pastel-200 rounded-2xl p-12 flex items-center justify-center h-96"
      >
        <div class="text-center">
          <div class="text-9xl mb-4">{{ produto.imagem }}</div>
          <span
            class="inline-block bg-pastel-200 text-pastel-800 text-sm font-semibold px-4 py-2 rounded-full"
          >
            {{ produto.categoria }}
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
            <div class="flex text-yellow-400 text-2xl">
              <span v-for="i in 5" :key="i">
                {{ i <= Math.round(produto.rating) ? '⭐' : '☆' }}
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
          <div class="bg-pastel-50 p-4 rounded-lg border-l-4 border-pastel-500">
            <p class="text-pastel-700 text-sm">
              ℹ️ Este medicamento não necessita de prescrição médica, mas
              consulte um profissional se tiver dúvidas.
            </p>
          </div>
        </div>

        <!-- Estoque -->
        <div class="flex items-center gap-4 p-4 bg-pastel-100 rounded-lg">
          <span class="text-2xl">📦</span>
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
        </div>

        <!-- Adicionar ao carrinho -->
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
                ➖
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
                ➕
              </button>
            </div>
          </div>

          <button
            v-if="produto.estoque > 0"
            @click="adicionarAoCarrinhoCompleto"
            class="w-full bg-gradient-to-r from-pastel-500 to-pastel-600 hover:from-pastel-600 hover:to-pastel-700 text-white font-bold py-4 rounded-lg transition transform hover:scale-105 flex items-center justify-center gap-3 text-lg"
          >
            🛒 Adicionar ao Carrinho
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
                {{ i <= Math.round(mediaAvaliacao) ? '⭐' : '☆' }}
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
              <span class="text-sm w-6">{{ rating }}⭐</span>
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
            ✍️ Deixar Avaliação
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
                  class="text-4xl transition hover:scale-110"
                  :class="{ 'opacity-50': i > formularioAvaliacao.rating }"
                >
                  ⭐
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
                    {{ i <= avaliacao.rating ? '⭐' : '☆' }}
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

    <!-- Produto não encontrado -->
    <div v-else class="text-center py-12">
      <div class="text-6xl mb-4">⚠️</div>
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
import { formatarMoeda } from '~/utils/formatters'

const route = useRoute()
const router = useRouter()
const { getProdutoById, getProdutosPorCategoria } = useProdutos()
const { adicionarAoCarrinho } = useCarrinho()
const {
  getAvaliacoesPorProduto,
  carregarAvaliacoes,
  adicionarAvaliacao,
  mediaAvaliacao: getMediaAvaliacao,
} = useAvaliacoes()

const quantidade = ref(1)
const mostraFormularioAvaliacao = ref(false)
const produtoId = computed(() => Number(route.params.id))
const produto = computed(() => getProdutoById(produtoId.value))
const avaliacoesProduto = computed(() =>
  getAvaliacoesPorProduto(produtoId.value),
)
const mediaAvaliacao = computed(() => getMediaAvaliacao(produtoId.value))

const formularioAvaliacao = ref({
  usuario: '',
  rating: 5,
  titulo: '',
  comentario: '',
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
        avatar: '👤',
      })
      formularioAvaliacao.value = {
        usuario: '',
        rating: 5,
        titulo: '',
        comentario: '',
      }
      mostraFormularioAvaliacao.value = false
      alert('Avaliação enviada com sucesso! 🎉')
    } catch (e: any) {
      alert(e?.data?.message || e?.message || 'Erro ao enviar avaliação')
    }
  }
}

const adicionarAoCarrinhoCompleto = () => {
  if (produto.value) {
    adicionarAoCarrinho(produto.value)
    alert(`${produto.value.nome} adicionado ao carrinho!`)
    quantidade.value = 1
  }
}

const voltarAoCatalogo = () => {
  router.push('/')
}

onMounted(() => carregarAvaliacoes(produtoId.value))
watch(produtoId, (novoId) => carregarAvaliacoes(novoId))
</script>
