<template>
  <div class="fixed bottom-6 right-6 z-50">
    <button
      v-if="!chatAberto"
      @click="abrirChat"
      class="group flex h-16 w-16 items-center justify-center rounded-2xl bg-pastel-900 text-white shadow-[0_18px_40px_-18px_rgba(30,85,119,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-pastel-800"
      aria-label="Abrir suporte"
    >
      <span class="absolute inset-0 rounded-2xl border border-white/10"></span>
      <Icon name="message-text" size="26" class="relative z-10" />
    </button>

    <div
      v-else
      class="flex h-[min(42rem,calc(100vh-1.5rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_30px_80px_-28px_rgba(15,23,42,0.35)]"
    >
      <div
        class="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-5 py-4 text-white"
      >
        <div class="flex items-center gap-3">
          <div
            class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15"
          >
            <Icon name="pill" size="20" class="text-white" />
          </div>
          <div>
            <h3
              class="text-sm font-semibold tracking-[0.08em] text-white/90 uppercase"
            >
              Central de Atendimento
            </h3>
            <div class="mt-1 flex items-center gap-2 text-xs text-slate-300">
              <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
              <span>Pills Paradise</span>
            </div>
          </div>
        </div>
        <button
          @click="fecharChat"
          class="flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
          aria-label="Fechar suporte"
        >
          <Icon name="close" size="18" />
        </button>
      </div>

      <div
        class="border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-500"
      >
        Atendimento automatizado para pedidos, entrega, trocas e suporte
        comercial.
      </div>

      <div class="flex-1 space-y-4 overflow-y-auto bg-slate-50 px-4 py-5">
        <div
          v-for="msg in mensagens"
          :key="msg.id"
          :class="[
            'flex gap-3',
            msg.role === 'user' ? 'justify-end' : 'justify-start',
          ]"
        >
          <div
            v-if="msg.role === 'assistant'"
            class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-2xl bg-white text-pastel-800 shadow-sm ring-1 ring-slate-200"
          >
            <Icon name="pill" size="18" />
          </div>
          <div
            :class="[
              'max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm',
              msg.role === 'user'
                ? 'rounded-br-md bg-slate-900 text-white'
                : 'rounded-bl-md border border-slate-200 bg-white text-slate-700',
            ]"
          >
            {{ msg.content }}
          </div>
        </div>

        <div v-if="carregando" class="flex gap-3">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-2xl bg-white text-pastel-800 shadow-sm ring-1 ring-slate-200"
          >
            <Icon name="loading" size="18" />
          </div>
          <div
            class="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-500 shadow-sm"
          >
            <span>Analisando sua mensagem</span>
            <span class="flex gap-1 text-slate-400">
              <span class="animate-bounce" style="animation-delay: 0s">•</span>
              <span class="animate-bounce" style="animation-delay: 0.1s"
                >•</span
              >
              <span class="animate-bounce" style="animation-delay: 0.2s"
                >•</span
              >
            </span>
          </div>
        </div>

        <div
          v-if="erroAtual"
          class="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <Icon name="alert-circle" size="18" class="mt-0.5 flex-shrink-0" />
          <span>{{ erroAtual }}</span>
        </div>

        <div ref="mesagensEndRef"></div>
      </div>

      <div class="border-t border-slate-200 bg-white p-3">
        <form @submit.prevent="enviarMsg" class="flex gap-2">
          <input
            v-model="inputMsg"
            class="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-pastel-500 focus:ring-4 focus:ring-pastel-100"
            placeholder="Digite sua dúvida sobre pedido, entrega ou pagamento"
            :disabled="carregando"
          />
          <button
            type="submit"
            :disabled="carregando || !inputMsg.trim()"
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-pastel-700 text-white transition hover:bg-pastel-800 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Enviar mensagem"
          >
            <Icon name="send" size="18" />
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
