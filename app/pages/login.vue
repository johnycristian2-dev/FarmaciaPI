<template>
  <div class="min-h-screen flex items-center justify-center py-12 px-4">
    <div class="w-full max-w-md">
      <div class="pp-surface rounded-3xl overflow-hidden shadow-2xl">
        <div class="bg-gradient-to-r from-[#0f2d4a] to-[#1f7ae0] p-8 text-center text-white">
          <div class="text-5xl mb-3">💊</div>
          <h1 class="text-3xl font-bold">Pills Paradise</h1>
          <p class="text-[#d2e8ff] mt-2">Acesse sua conta com segurança</p>
        </div>

        <div class="p-8">
          <div class="mb-5 p-3 rounded-xl border border-[#d9e7f3] bg-[#f6fbff] text-[#36506a] text-sm">
            Conexão segura e acompanhamento de pedidos em tempo real.
          </div>

          <form @submit.prevent="login" class="space-y-4">
            <div>
              <label class="block text-[#36506a] font-semibold mb-2">Email</label>
              <input
                v-model="formulario.email"
                type="email"
                placeholder="seu@email.com"
                class="w-full px-4 py-3 border border-[#d9e7f3] rounded-xl pp-ring-focus transition bg-[#f6fbff] text-[#12263a]"
              />
            </div>

            <div>
              <label class="block text-[#36506a] font-semibold mb-2">Senha</label>
              <input
                v-model="formulario.senha"
                type="password"
                placeholder="Sua senha"
                class="w-full px-4 py-3 border border-[#d9e7f3] rounded-xl pp-ring-focus transition bg-[#f6fbff] text-[#12263a]"
              />
            </div>

            <div class="flex items-center justify-between">
              <label class="flex items-center gap-2">
                <input
                  v-model="formulario.lembrar"
                  type="checkbox"
                  class="w-4 h-4"
                />
                <span class="text-[#5d738b] text-sm">Lembrar de mim</span>
              </label>
              <a
                href="#"
                class="text-[#1f7ae0] hover:underline text-sm font-semibold"
              >
                Esqueci a senha
              </a>
            </div>

            <div
              v-if="mensagemErro"
              class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl"
            >
              {{ mensagemErro }}
            </div>

            <button
              type="submit"
              :disabled="carregando"
              class="w-full bg-[#1f7ae0] hover:bg-[#125fba] disabled:opacity-50 text-white font-bold py-3 rounded-xl transition"
            >
              {{ carregando ? 'Entrando...' : 'Fazer Login' }}
            </button>
          </form>

          <div class="relative my-6">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-[#d9e7f3]"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-[#7d93a9]">ou</span>
            </div>
          </div>

          <p class="text-center text-[#5d738b]">
            Não tem conta?
            <NuxtLink
              to="/cadastro"
              class="text-[#1f7ae0] font-bold hover:underline"
            >
              Cadastre-se
            </NuxtLink>
          </p>
        </div>
      </div>

      <div class="mt-6 bg-[#f6fbff] border border-[#d9e7f3] rounded-xl p-4 text-center text-sm text-[#36506a]">
        <p class="font-semibold mb-2">Acesso de gerente:</p>
        <p>
          Email: johnycristian2@gmail.com
        </p>
        <p>Senha: 123johny</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const router = useRouter()
const { login: loginUsuario } = useAuth()

const formulario = ref({
  email: '',
  senha: '',
  lembrar: false,
})

const mensagemErro = ref('')
const carregando = ref(false)

const login = async () => {
  mensagemErro.value = ''
  carregando.value = true

  try {
    await loginUsuario(formulario.value.email, formulario.value.senha)
    await router.push('/perfil')
  } catch (error: any) {
    mensagemErro.value = error.message || 'Erro ao fazer login'
  } finally {
    carregando.value = false
  }
}
</script>
