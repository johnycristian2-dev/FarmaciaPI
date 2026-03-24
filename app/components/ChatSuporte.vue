<template>
  <div class="fixed bottom-6 right-6 z-50">
    <!-- Botão flutuante (quando chat fechado) -->
    <button
      v-if="!chatAberto"
      @click="abrirChat"
      class="w-16 h-16 rounded-full bg-gradient-to-r from-pastel-500 to-pastel-600 text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center text-2xl"
    >
      💬
    </button>

    <!-- Janela do chat (quando aberto) -->
    <div
      v-else
      class="w-96 h-screen sm:h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border-2 border-pastel-200"
    >
      <!-- Header -->
      <div
        class="bg-gradient-to-r from-pastel-500 to-pastel-600 text-white p-4 flex justify-between items-center"
      >
        <div class="flex items-center gap-2">
          <span class="text-2xl">💊</span>
          <div>
            <h3 class="font-bold">Pills Paradise</h3>
            <p class="text-xs text-pastel-100">Suporte online</p>
          </div>
        </div>
        <button
          @click="fecharChat"
          class="text-xl hover:bg-pastel-700 w-8 h-8 rounded-full flex items-center justify-center transition"
        >
          ✕
        </button>
      </div>

      <!-- Mensagens -->
      <div class="flex-1 overflow-y-auto p-4 space-y-3 bg-pastel-50">
        <div
          v-for="msg in mensagens"
          :key="msg.id"
          :class="[
            'flex gap-2',
            msg.role === 'user' ? 'justify-end' : 'justify-start',
          ]"
        >
          <div v-if="msg.role === 'assistant'" class="text-2xl flex-shrink-0">
            💊
          </div>
          <div
            :class="[
              'max-w-xs px-4 py-2 rounded-lg text-sm',
              msg.role === 'user'
                ? 'bg-gradient-to-r from-pastel-500 to-pastel-600 text-white rounded-br-none'
                : 'bg-white text-pastel-900 border border-pastel-200 rounded-bl-none',
            ]"
          >
            {{ msg.content }}
          </div>
        </div>

        <!-- Loading -->
        <div v-if="carregando" class="flex gap-2">
          <div class="text-2xl">💊</div>
          <div
            class="bg-white border border-pastel-200 px-4 py-2 rounded-lg flex gap-1"
          >
            <span class="animate-bounce" style="animation-delay: 0s">•</span>
            <span class="animate-bounce" style="animation-delay: 0.1s">•</span>
            <span class="animate-bounce" style="animation-delay: 0.2s">•</span>
          </div>
        </div>

        <!-- Erro -->
        <div
          v-if="erroAtual"
          class="bg-red-100 border border-red-300 text-red-700 px-4 py-2 rounded-lg text-sm"
        >
          ⚠️ {{ erroAtual }}
        </div>

        <div ref="mesagensEndRef"></div>
      </div>

      <!-- Input -->
      <div class="border-t border-pastel-200 p-3 bg-white">
        <form @submit.prevent="enviarMsg" class="flex gap-2">
          <input
            v-model="inputMsg"
            class="flex-1 px-4 py-2 border border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 text-sm"
            placeholder="Digite sua mensagem..."
            :disabled="carregando"
          />
          <button
            type="submit"
            :disabled="carregando || !inputMsg.trim()"
            class="px-4 py-2 bg-gradient-to-r from-pastel-500 to-pastel-600 text-white rounded-lg hover:from-pastel-600 hover:to-pastel-700 disabled:opacity-50 transition text-sm font-semibold"
          >
            ✓
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useChat } from '~/composables/useChat'

const {
  mensagens,
  carregando,
  erroAtual,
  enviarMensagem,
  inicializarChat,
  limparChat,
} = useChat()
const chatAberto = ref(false)
const inputMsg = ref('')
const mesagensEndRef = ref<HTMLElement | null>(null)

const abrirChat = () => {
  chatAberto.value = true
  inicializarChat()
  nextTick(() => scrollParaBaixo())
}

const fecharChat = () => {
  chatAberto.value = false
  inputMsg.value = ''
  limparChat()
}

const enviarMsg = async () => {
  if (!inputMsg.value.trim()) return
  const msg = inputMsg.value
  inputMsg.value = ''
  await enviarMensagem(msg)
  nextTick(() => scrollParaBaixo())
}

const scrollParaBaixo = () => {
  mesagensEndRef.value?.scrollIntoView({ behavior: 'smooth' })
}

watch(
  () => mensagens.value.length,
  () => nextTick(() => scrollParaBaixo()),
)
</script>
