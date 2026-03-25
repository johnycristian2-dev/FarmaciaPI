<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn"
    @click="$emit('close')"
  >
    <div
      class="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-96 overflow-hidden flex flex-col"
      @click.stop
    >
      <div
        class="bg-gradient-to-r from-pastel-400 to-pastel-500 p-6 flex justify-between items-center"
      >
        <div class="flex items-center gap-3">
          <span
            class="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 text-white ring-1 ring-white/20"
          >
            <Icon name="shopping-cart" size="20" />
          </span>
          <h2 class="text-2xl font-bold text-white">Seu Carrinho</h2>
        </div>
        <button
          @click="$emit('close')"
          class="flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:bg-pastel-600"
          aria-label="Fechar carrinho"
        >
          <Icon name="close" size="18" />
        </button>
      </div>

      <div
        v-if="carrinho.length > 0"
        class="flex-1 overflow-y-auto p-4 space-y-3"
      >
        <div
          v-for="item in carrinho"
          :key="item.id"
          class="flex items-center gap-3 bg-pastel-50 p-3 rounded-lg group hover:bg-pastel-100 transition"
        >
          <img
            :src="resolveProductImage(item)"
            :alt="item.nome"
            class="h-16 w-16 rounded-xl bg-white object-contain p-2 shadow-sm ring-1 ring-pastel-100"
            @error="onImageError"
          />
          <div class="flex-1">
            <p class="font-semibold text-pastel-900 text-sm">{{ item.nome }}</p>
            <p class="text-pastel-600 text-xs">
              {{ formatarMoeda(item.preco) }} x {{ item.quantidade }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <button
              @click="atualizarQuantidade(item.id, item.quantidade - 1)"
              class="p-1 rounded hover:bg-pastel-200 transition text-pastel-800"
              aria-label="Diminuir quantidade"
            >
              <Icon name="minus" size="18" />
            </button>
            <span
              class="text-sm font-semibold text-pastel-800 w-6 text-center"
              >{{ item.quantidade }}</span
            >
            <button
              @click="atualizarQuantidade(item.id, item.quantidade + 1)"
              class="p-1 rounded hover:bg-pastel-200 transition text-pastel-800"
              aria-label="Aumentar quantidade"
            >
              <Icon name="plus" size="18" />
            </button>
            <button
              @click="removerDoCarrinho(item.id)"
              class="ml-2 p-1 rounded hover:bg-red-200 transition text-red-600"
              aria-label="Remover item"
            >
              <Icon name="delete" size="18" />
            </button>
          </div>
        </div>
      </div>

      <div v-else class="flex-1 flex items-center justify-center">
        <div class="text-center">
          <div
            class="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-pastel-100 text-pastel-400"
          >
            <Icon name="shopping-cart" size="30" />
          </div>
          <p class="text-pastel-600 font-semibold">Seu carrinho está vazio</p>
          <p class="text-pastel-400 text-sm">
            Adicione medicamentos para começar!
          </p>
        </div>
      </div>

      <div
        v-if="carrinho.length > 0"
        class="border-t border-pastel-200 p-4 space-y-3"
      >
        <div class="flex justify-between text-lg font-bold text-pastel-900">
          <span>Total:</span>
          <span class="text-pastel-600">{{ formatarMoeda(total) }}</span>
        </div>
        <button
          @click="continuarCompra"
          class="w-full bg-gradient-to-r from-pastel-500 to-pastel-600 hover:from-pastel-600 hover:to-pastel-700 text-white font-bold py-3 rounded-lg transition transform hover:scale-105 flex items-center justify-center gap-2"
        >
          <Icon name="credit-card" size="18" />
          <span>Ir para Checkout</span>
        </button>
        <button
          @click="limparCarrinho"
          class="w-full bg-pastel-100 hover:bg-pastel-200 text-pastel-800 font-semibold py-2 rounded-lg transition"
        >
          Limpar Carrinho
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCarrinho } from '~/composables/useCarrinho'
import { formatarMoeda } from '~/utils/formatters'
import {
  getDefaultProductImage,
  resolveProductImage,
} from '~/utils/produtoImagem'

defineEmits<{
  close: []
}>()

const {
  carrinho,
  removerDoCarrinho,
  atualizarQuantidade,
  limparCarrinho,
  total,
} = useCarrinho()

const onImageError = (event: Event) => {
  const target = event.target as HTMLImageElement | null
  if (!target) return
  target.src = getDefaultProductImage()
}

const continuarCompra = () => {
  navigateTo('/checkout')
}
</script>

<style>
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.animate-fadeIn {
  animation: fadeIn 0.2s ease-in-out;
}
</style>
