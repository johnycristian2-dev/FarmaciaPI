<template>
  <div
    class="gerente-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8"
  >
    <section
      class="bg-gradient-to-r from-pastel-700 to-pastel-800 text-white rounded-2xl p-6"
    >
      <h1 class="mb-2 flex items-center gap-3 text-3xl font-bold">
        <Icon name="store" size="28" />
        <span>Painel do Gerente</span>
      </h1>
      <p class="text-pastel-100">
        Gestão de catálogo e pedidos para operação da loja.
      </p>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div
        class="bg-white rounded-xl shadow-md p-4 border-l-4 border-pastel-500"
      >
        <p class="text-sm text-pastel-600">Produtos Ativos</p>
        <p class="text-2xl font-bold text-pastel-900">
          {{ totalProdutosAtivos }}
        </p>
      </div>
      <div
        class="bg-white rounded-xl shadow-md p-4 border-l-4 border-pastel-500"
      >
        <p class="text-sm text-pastel-600">Pedidos Pendentes</p>
        <p class="text-2xl font-bold text-pastel-900">{{ pedidosPendentes }}</p>
      </div>
      <div
        class="bg-white rounded-xl shadow-md p-4 border-l-4 border-pastel-500"
      >
        <p class="text-sm text-pastel-600">Faturamento Total</p>
        <p class="text-2xl font-bold text-pastel-900">
          {{ formatarMoeda(faturamentoTotal) }}
        </p>
      </div>
      <div
        class="bg-white rounded-xl shadow-md p-4 border-l-4 border-pastel-500"
      >
        <p class="text-sm text-pastel-600">Estoque Baixo (&lt; 10)</p>
        <p class="text-2xl font-bold text-pastel-900">{{ estoqueBaixo }}</p>
      </div>
    </section>

    <section class="bg-white rounded-xl shadow-md p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="flex items-center gap-2 text-2xl font-bold text-pastel-900">
          <Icon name="pill" size="22" />
          <span>Cadastro de Produtos</span>
        </h2>
        <button
          type="button"
          @click="limparFormularioProduto"
          class="px-4 py-2 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-semibold rounded-lg"
        >
          Novo Produto
        </button>
      </div>

      <form
        @submit.prevent="salvarProduto"
        class="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6"
      >
        <input
          v-model="formProduto.nome"
          type="text"
          placeholder="Nome"
          class="px-3 py-2 rounded-lg border border-pastel-300"
        />
        <input
          v-model="formProduto.categoria"
          type="text"
          placeholder="Categoria"
          class="px-3 py-2 rounded-lg border border-pastel-300"
        />
        <input
          v-model.number="formProduto.preco"
          type="number"
          min="0"
          step="0.01"
          placeholder="Preço"
          class="px-3 py-2 rounded-lg border border-pastel-300"
        />
        <input
          v-model.number="formProduto.frete"
          type="number"
          min="0"
          step="0.01"
          placeholder="Frete"
          class="px-3 py-2 rounded-lg border border-pastel-300"
        />
        <input
          v-model.number="formProduto.estoque"
          type="number"
          min="0"
          placeholder="Estoque"
          class="px-3 py-2 rounded-lg border border-pastel-300"
        />
        <input
          v-model.number="formProduto.vendas"
          type="number"
          min="0"
          placeholder="Vendas"
          class="px-3 py-2 rounded-lg border border-pastel-300"
        />
        <input
          v-model.number="formProduto.rating"
          type="number"
          min="0"
          max="5"
          step="0.1"
          placeholder="Rating"
          class="px-3 py-2 rounded-lg border border-pastel-300"
        />
        <input
          v-model.number="formProduto.recomendacoes"
          type="number"
          min="0"
          placeholder="Recomendações"
          class="px-3 py-2 rounded-lg border border-pastel-300"
        />
        <div
          class="md:col-span-2 space-y-3 rounded-lg border border-pastel-300 bg-pastel-50 px-3 py-2"
        >
          <div class="flex flex-wrap items-center gap-2">
            <label
              class="cursor-pointer px-3 py-2 rounded-lg bg-pastel-600 hover:bg-pastel-700 text-white text-sm font-semibold"
            >
              {{ enviandoImagens ? 'Enviando...' : 'Selecionar imagens' }}
              <input
                type="file"
                accept="image/*"
                multiple
                class="hidden"
                :disabled="enviandoImagens"
                @change="selecionarArquivosImagem"
              />
            </label>
            <span class="text-xs text-pastel-700">
              Você pode enviar várias fotos e definir a principal clicando na
              miniatura.
            </span>
          </div>

          <div class="flex gap-2">
            <input
              v-model="novaUrlImagem"
              type="text"
              placeholder="Ou cole uma URL de imagem"
              class="flex-1 px-3 py-2 rounded-lg border border-pastel-300"
            />
            <button
              type="button"
              @click="adicionarImagemPorUrl"
              class="px-3 py-2 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 rounded-lg font-semibold"
            >
              Adicionar URL
            </button>
          </div>

          <div class="flex flex-wrap gap-2">
            <button
              v-for="(imagem, index) in imagensFormulario"
              :key="`${imagem}-${index}`"
              type="button"
              @click="definirImagemPrincipal(imagem)"
              class="group relative"
            >
              <img
                :src="imagem"
                alt="Imagem do produto"
                class="h-14 w-14 rounded-lg bg-white object-contain p-1 shadow-sm ring-1"
                :class="index === 0 ? 'ring-pastel-600' : 'ring-pastel-100'"
                @error="onImageError"
              />
              <span
                v-if="index === 0"
                class="absolute -top-2 left-1/2 -translate-x-1/2 rounded bg-pastel-700 px-1.5 py-0.5 text-[10px] font-semibold text-white"
              >
                Principal
              </span>
              <span
                @click.stop="removerImagemFormulario(imagem)"
                class="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white opacity-0 transition group-hover:opacity-100"
              >
                x
              </span>
            </button>
          </div>

          <p class="text-xs text-pastel-700">
            Se nenhuma imagem for enviada, o sistema usa uma imagem padrão
            coerente com o produto.
          </p>
        </div>
        <input
          v-model="formProduto.descricao"
          type="text"
          placeholder="Descrição"
          class="px-3 py-2 rounded-lg border border-pastel-300 md:col-span-2"
        />
        <label
          class="flex items-center gap-2 px-3 py-2 rounded-lg border border-pastel-300"
        >
          <input v-model="formProduto.exigeReceita" type="checkbox" />
          Exige receita
        </label>
        <label
          class="flex items-center gap-2 px-3 py-2 rounded-lg border border-pastel-300"
        >
          <input v-model="formProduto.ativo" type="checkbox" />
          Ativo
        </label>
        <button
          type="submit"
          class="px-4 py-2 bg-pastel-600 hover:bg-pastel-700 text-white font-semibold rounded-lg"
        >
          {{ formProduto.id ? 'Atualizar' : 'Cadastrar' }}
        </button>
      </form>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left border-b border-pastel-200 text-pastel-700">
              <th class="py-2">Produto</th>
              <th>Preço</th>
              <th>Frete</th>
              <th>Estoque</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="produto in produtos"
              :key="produto.id"
              class="border-b border-pastel-100"
            >
              <td class="py-2">
                <div class="flex items-center gap-3">
                  <img
                    :src="resolveProductImage(produto)"
                    :alt="produto.nome"
                    class="h-14 w-14 rounded-xl bg-pastel-50 object-contain p-1 shadow-sm ring-1 ring-pastel-100"
                    @error="onImageError"
                  />
                  <div>
                    <p class="font-semibold text-pastel-900">
                      {{ produto.nome }}
                    </p>
                    <p class="text-xs text-pastel-600">
                      {{ produto.categoria }}
                    </p>
                    <p
                      v-if="produto.exigeReceita"
                      class="text-xs font-semibold text-amber-700"
                    >
                      Receita obrigatória
                    </p>
                  </div>
                </div>
              </td>
              <td>{{ formatarMoeda(produto.preco) }}</td>
              <td>{{ formatarMoeda(produto.frete) }}</td>
              <td>{{ produto.estoque }}</td>
              <td>
                <span
                  :class="produto.ativo ? 'text-green-700' : 'text-red-700'"
                >
                  {{ produto.ativo ? 'Ativo' : 'Inativo' }}
                </span>
              </td>
              <td class="space-x-2">
                <button
                  @click="editarProduto(produto)"
                  class="px-2 py-1 bg-pastel-200 rounded"
                >
                  Editar
                </button>
                <button
                  @click="desativarProduto(produto.id)"
                  class="px-2 py-1 bg-red-100 text-red-700 rounded"
                >
                  Inativar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="bg-white rounded-xl shadow-md p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="flex items-center gap-2 text-2xl font-bold text-pastel-900">
          <Icon name="package-variant" size="22" />
          <span>Gestão de Pedidos</span>
        </h2>
        <button
          @click="carregarPedidosGerente"
          class="px-4 py-2 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-semibold rounded-lg"
        >
          Recarregar
        </button>
      </div>

      <div class="space-y-4">
        <div
          v-for="pedido in pedidos"
          :key="pedido.id"
          class="border border-pastel-200 rounded-lg p-4"
        >
          <div
            class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3"
          >
            <div>
              <p class="font-bold text-pastel-900">Pedido #{{ pedido.id }}</p>
              <p class="text-sm text-pastel-700">
                {{ pedido.cliente?.nome }} - {{ pedido.cliente?.email }}
              </p>
            </div>
            <p class="text-sm text-pastel-700">
              Total atual: <strong>{{ formatarMoeda(pedido.total) }}</strong>
            </p>
          </div>

          <div
            v-if="
              pedido.receitaStatus !== 'nao_aplicavel' ||
              pedido.receitaArquivoUrl
            "
            class="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
          >
            <p class="font-semibold">
              Receita médica: {{ receitaStatusLabel(pedido.receitaStatus) }}
            </p>
            <a
              v-if="pedido.receitaArquivoUrl"
              :href="pedido.receitaArquivoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-1 inline-block font-semibold underline"
            >
              Abrir receita enviada
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-6 gap-2 mb-3">
            <select
              v-model="pedidoDraft[pedido.id].status"
              class="px-3 py-2 rounded-lg border border-pastel-300"
            >
              <option value="confirmado">Confirmado</option>
              <option value="processando">Processando</option>
              <option value="enviado">Enviado</option>
              <option value="entregue">Entregue</option>
              <option value="cancelado">Cancelado</option>
            </select>
            <select
              v-model="pedidoDraft[pedido.id].receitaStatus"
              :disabled="pedido.receitaStatus === 'nao_aplicavel'"
              class="px-3 py-2 rounded-lg border border-pastel-300 disabled:bg-slate-100 disabled:text-slate-500"
            >
              <option value="nao_aplicavel">Sem receita</option>
              <option value="pendente">Receita pendente</option>
              <option value="aprovada">Receita aprovada</option>
              <option value="rejeitada">Receita rejeitada</option>
            </select>
            <input
              v-model.number="pedidoDraft[pedido.id].subtotal"
              type="number"
              step="0.01"
              placeholder="Subtotal"
              class="px-3 py-2 rounded-lg border border-pastel-300"
            />
            <input
              v-model.number="pedidoDraft[pedido.id].frete"
              type="number"
              step="0.01"
              placeholder="Frete"
              class="px-3 py-2 rounded-lg border border-pastel-300"
            />
            <input
              v-model.number="pedidoDraft[pedido.id].desconto"
              type="number"
              step="0.01"
              placeholder="Desconto"
              class="px-3 py-2 rounded-lg border border-pastel-300"
            />
            <input
              v-model.number="pedidoDraft[pedido.id].total"
              type="number"
              step="0.01"
              placeholder="Total"
              class="px-3 py-2 rounded-lg border border-pastel-300"
            />
          </div>

          <div class="flex justify-end">
            <button
              @click="salvarPedido(pedido.id)"
              :disabled="salvandoPedido[pedido.id]"
              class="px-4 py-2 bg-pastel-600 hover:bg-pastel-700 disabled:opacity-50 text-white font-semibold rounded-lg"
            >
              {{ salvandoPedido[pedido.id] ? 'Salvando...' : 'Salvar Ajustes' }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'gerente',
})

import { useProdutos } from '~/composables/useProdutos'
import { useAuth } from '~/composables/useAuth'
import { formatarMoeda } from '~/utils/formatters'
import {
  getDefaultProductImage,
  resolveProductImage,
  resolveProductImages,
} from '~/utils/produtoImagem'

const { authHeaders } = useAuth()
const {
  produtos,
  carregarProdutos,
  criarProduto,
  atualizarProduto,
  inativarProduto,
} = useProdutos()

const pedidos = ref<any[]>([])
const pedidoDraft = ref<Record<number, any>>({})
const salvandoPedido = ref<Record<number, boolean>>({})

const formProduto = ref<any>({
  id: null,
  nome: '',
  descricao: '',
  preco: 0,
  frete: 0,
  vendas: 0,
  imagem: '',
  imagens: [] as string[],
  categoria: '',
  estoque: 0,
  rating: 0,
  recomendacoes: 0,
  exigeReceita: false,
  ativo: true,
})
const enviandoImagens = ref(false)
const novaUrlImagem = ref('')

const totalProdutosAtivos = computed(
  () => produtos.value.filter((item) => item.ativo).length,
)
const pedidosPendentes = computed(
  () =>
    pedidos.value.filter((p) =>
      ['confirmado', 'processando'].includes(String(p.status || '')),
    ).length,
)
const faturamentoTotal = computed(() =>
  pedidos.value.reduce((acc, p) => acc + Number(p.total || 0), 0),
)
const estoqueBaixo = computed(
  () =>
    produtos.value.filter((item) => Number(item.estoque) < 10 && item.ativo)
      .length,
)
const imagensFormulario = computed<string[]>(() =>
  resolveProductImages(formProduto.value).filter(
    (item): item is string => typeof item === 'string' && item.length > 0,
  ),
)
const previewImagemProduto = computed(() => imagensFormulario.value[0])

const onImageError = (event: Event) => {
  const target = event.target as HTMLImageElement | null
  if (!target) return
  target.src = getDefaultProductImage()
}

const receitaStatusLabel = (status: string) => {
  const labels: Record<string, string> = {
    nao_aplicavel: 'Nao se aplica',
    pendente: 'Pendente',
    aprovada: 'Aprovada',
    rejeitada: 'Rejeitada',
  }

  return labels[status] || status
}

const limparFormularioProduto = () => {
  formProduto.value = {
    id: null,
    nome: '',
    descricao: '',
    preco: 0,
    frete: 0,
    vendas: 0,
    imagem: '',
    imagens: [],
    categoria: '',
    estoque: 0,
    rating: 0,
    recomendacoes: 0,
    exigeReceita: false,
    ativo: true,
  }
}

const editarProduto = (produto: any) => {
  const imagens = resolveProductImages(produto)
  formProduto.value = {
    ...produto,
    imagem: imagens[0],
    imagens,
  }
}

const removerImagemFormulario = (imagem: string) => {
  const imagensAtuais = Array.isArray(formProduto.value.imagens)
    ? formProduto.value.imagens
    : []
  const novasImagens = imagensAtuais.filter((item: string) => item !== imagem)

  formProduto.value.imagens = novasImagens
  formProduto.value.imagem = novasImagens[0] || ''
}

const definirImagemPrincipal = (imagem: string) => {
  const imagensAtuais = Array.isArray(formProduto.value.imagens)
    ? formProduto.value.imagens
    : []
  const restantes = imagensAtuais.filter((item: string) => item !== imagem)
  formProduto.value.imagens = [imagem, ...restantes]
  formProduto.value.imagem = imagem
}

const uploadImagemProduto = async (file: File) => {
  const headers = authHeaders.value as Record<string, string>
  const body = new FormData()
  body.append('imagem', file)

  const response = await $fetch<{ url: string }>(
    '/api/uploads/produto-imagem',
    {
      method: 'POST',
      headers,
      body,
    },
  )

  return response.url
}

const selecionarArquivosImagem = async (event: Event) => {
  const target = event.target as HTMLInputElement | null
  const files = target?.files ? Array.from(target.files) : []
  if (files.length === 0) return

  enviandoImagens.value = true
  try {
    const novasUrls: string[] = []
    for (const file of files) {
      const url = await uploadImagemProduto(file)
      novasUrls.push(url)
    }

    const imagensAtuais = Array.isArray(formProduto.value.imagens)
      ? formProduto.value.imagens
      : []
    const imagensUnicas = Array.from(new Set([...imagensAtuais, ...novasUrls]))
    formProduto.value.imagens = imagensUnicas
    formProduto.value.imagem = imagensUnicas[0] || ''
  } catch (error: any) {
    alert(error?.data?.message || 'Erro ao enviar imagens do produto.')
  } finally {
    enviandoImagens.value = false
    if (target) target.value = ''
  }
}

const adicionarImagemPorUrl = () => {
  const url = String(novaUrlImagem.value || '').trim()
  if (!url) return

  if (!/^https?:\/\/|^\/|^data:image\//i.test(url)) {
    alert('Informe uma URL válida (http, https, /caminho ou data:image).')
    return
  }

  const imagensAtuais = Array.isArray(formProduto.value.imagens)
    ? formProduto.value.imagens
    : []
  const imagensUnicas = Array.from(new Set([...imagensAtuais, url]))
  formProduto.value.imagens = imagensUnicas
  formProduto.value.imagem = imagensUnicas[0] || ''
  novaUrlImagem.value = ''
}

const salvarProduto = async () => {
  const headers = authHeaders.value as Record<string, string>

  if (
    !formProduto.value.nome ||
    !formProduto.value.descricao ||
    !formProduto.value.categoria
  ) {
    alert('Preencha nome, descrição e categoria do produto.')
    return
  }

  const imagensResolvidas = resolveProductImages(formProduto.value)
  formProduto.value.imagens = imagensResolvidas
  formProduto.value.imagem = imagensResolvidas[0]

  try {
    if (formProduto.value.id) {
      await atualizarProduto(formProduto.value.id, formProduto.value, headers)
      alert('Produto atualizado.')
    } else {
      await criarProduto(formProduto.value, headers)
      alert('Produto cadastrado.')
    }
  } catch (error: any) {
    alert(error?.data?.message || 'Erro ao salvar produto.')
    return
  }

  limparFormularioProduto()
}

const desativarProduto = async (id: number) => {
  const headers = authHeaders.value as Record<string, string>
  await inativarProduto(id, headers)
  alert('Produto inativado.')
}

const carregarPedidosGerente = async () => {
  const headers = authHeaders.value as Record<string, string>
  pedidos.value = await $fetch<any[]>('/api/pedidos?all=1', {
    headers,
  })

  pedidoDraft.value = pedidos.value.reduce(
    (acc: Record<number, any>, item: any) => {
      acc[item.id] = {
        status: item.status,
        receitaStatus: item.receitaStatus || 'nao_aplicavel',
        subtotal: Number(item.subtotal || 0),
        frete: Number(item.frete || 0),
        desconto: Number(item.desconto || 0),
        total: Number(item.total || 0),
      }
      return acc
    },
    {},
  )
}

const salvarPedido = async (pedidoId: number) => {
  salvandoPedido.value[pedidoId] = true
  try {
    const headers = authHeaders.value as Record<string, string>
    const atualizado = await $fetch<any>(`/api/pedidos/${pedidoId}`, {
      method: 'PATCH',
      headers,
      body: pedidoDraft.value[pedidoId],
    })

    const idx = pedidos.value.findIndex((p) => p.id === pedidoId)
    if (idx >= 0) {
      pedidos.value[idx] = { ...pedidos.value[idx], ...atualizado }
    }

    alert('Pedido atualizado com sucesso.')
  } catch (error: any) {
    alert(error?.data?.message || 'Erro ao salvar pedido.')
  } finally {
    salvandoPedido.value[pedidoId] = false
  }
}

onMounted(async () => {
  const headers = authHeaders.value as Record<string, string>
  await carregarProdutos({ includeInactive: true, headers, force: true })
  await carregarPedidosGerente()
})
</script>

<style scoped>
.gerente-page {
  animation: revealManager 0.55s ease both;
}

.gerente-page :deep(.bg-white) {
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 22px 52px -38px rgba(15, 23, 42, 0.35);
}

.gerente-page :deep(.bg-pastel-50),
.gerente-page :deep(.bg-pastel-100),
.gerente-page :deep(.bg-pastel-200) {
  background-color: #f4f8f5 !important;
}

.gerente-page :deep(.text-pastel-900) {
  color: #0f172a !important;
}

.gerente-page :deep(.text-pastel-800),
.gerente-page :deep(.text-pastel-700),
.gerente-page :deep(.text-pastel-600) {
  color: #334155 !important;
}

@keyframes revealManager {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
