<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 animate-fadeIn"
    @click="$emit('close')"
  >
    <div
      class="flex max-h-[34rem] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_40px_100px_-45px_rgba(15,23,42,0.55)]"
      @click.stop
    >
      <div class="flex items-center justify-between bg-slate-900 p-6">
        <div class="flex items-center gap-3">
          <span
            class="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white"
          >
            <Icon name="shopping-cart" size="20" />
          </span>
          <h2 class="text-2xl font-bold text-white">Seu Carrinho</h2>
        </div>
        <button
          @click="$emit('close')"
          class="flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:bg-slate-700"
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
          class="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 transition hover:bg-emerald-50"
        >
          <img
            :src="resolveProductImage(item)"
            :alt="item.nome"
            class="h-16 w-16 rounded-xl bg-white object-contain p-2 shadow-sm ring-1 ring-pastel-100"
            @error="onImageError"
          />
          <div class="flex-1">
            <p class="text-sm font-semibold text-slate-900">{{ item.nome }}</p>
            <p class="text-xs text-slate-600">
              {{ formatarMoeda(item.preco) }} x {{ item.quantidade }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <button
              @click="atualizarQuantidade(item.id, item.quantidade - 1)"
              class="rounded p-1 text-slate-700 transition hover:bg-slate-200"
              aria-label="Diminuir quantidade"
            >
              <Icon name="minus" size="18" />
            </button>
            <span
              class="w-6 text-center text-sm font-semibold text-slate-800"
              >{{ item.quantidade }}</span
            >
            <button
              @click="atualizarQuantidade(item.id, item.quantidade + 1)"
              class="rounded p-1 text-slate-700 transition hover:bg-slate-200"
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
            class="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-500"
          >
            <Icon name="shopping-cart" size="30" />
          </div>
          <p class="font-semibold text-slate-700">Seu carrinho está vazio</p>
          <p class="text-sm text-slate-500">
            Adicione medicamentos para começar!
          </p>
        </div>
      </div>

      <div
        v-if="carrinho.length > 0"
        class="space-y-3 border-t border-slate-200 p-4"
      >
        <div class="flex justify-between text-lg font-bold text-slate-900">
          <span>Total:</span>
          <span class="text-emerald-700">{{ formatarMoeda(total) }}</span>
        </div>
        <button
          @click="continuarCompra"
          class="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 font-bold text-white transition hover:bg-emerald-800"
        >
          <Icon name="credit-card" size="18" />
          <span>Ir para Checkout</span>
        </button>
        <button
          @click="limparCarrinho"
          class="w-full rounded-xl bg-slate-100 py-2 font-semibold text-slate-700 transition hover:bg-slate-200"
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
