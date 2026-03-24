<template>
  <div
    class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn"
    @click="$emit('close')"
  >
    <div
      class="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-96 overflow-hidden flex flex-col"
      @click.stop
    >
      <!-- Header -->
      <div
        class="bg-gradient-to-r from-pastel-400 to-pastel-500 p-6 flex justify-between items-center"
      >
        <div class="flex items-center gap-3">
          <span class="text-2xl">🛒</span>
          <h2 class="text-2xl font-bold text-white">Seu Carrinho</h2>
        </div>
        <button
          @click="$emit('close')"
          class="text-white hover:bg-pastel-600 rounded-full p-1 transition text-2xl"
        >
          ✕
        </button>
      </div>

      <!-- Items -->
      <div
        v-if="carrinho.length > 0"
        class="flex-1 overflow-y-auto p-4 space-y-3"
      >
        <div
          v-for="item in carrinho"
          :key="item.id"
          class="flex items-center gap-3 bg-pastel-50 p-3 rounded-lg group hover:bg-pastel-100 transition"
        >
          <span class="text-3xl">{{ item.imagem }}</span>
          <div class="flex-1">
            <p class="font-semibold text-pastel-900 text-sm">{{ item.nome }}</p>
            <p class="text-pastel-600 text-xs">
              {{ formatarMoeda(item.preco) }} x {{ item.quantidade }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <button
              @click="atualizarQuantidade(item.id, item.quantidade - 1)"
              class="p-1 rounded hover:bg-pastel-200 transition text-lg"
            >
              ➖
            </button>
            <span
              class="text-sm font-semibold text-pastel-800 w-6 text-center"
              >{{ item.quantidade }}</span
            >
            <button
              @click="atualizarQuantidade(item.id, item.quantidade + 1)"
              class="p-1 rounded hover:bg-pastel-200 transition text-lg"
            >
              ➕
            </button>
            <button
              @click="removerDoCarrinho(item.id)"
              class="p-1 rounded hover:bg-red-200 transition ml-2 text-lg"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>

      <!-- Carrinho Vazio -->
      <div v-else class="flex-1 flex items-center justify-center">
        <div class="text-center">
          <div class="text-6xl text-pastel-300 mx-auto mb-2">🛒</div>
          <p class="text-pastel-600 font-semibold">Seu carrinho está vazio</p>
          <p class="text-pastel-400 text-sm">
            Adicione medicamentos para começar!
          </p>
        </div>
      </div>

      <!-- Footer -->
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
          💳 Ir para Checkout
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
