<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-pastel-100 to-pastel-300 py-12 px-4"
  >
    <div class="w-full max-w-md">
      <!-- Card -->
      <div class="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <!-- Header -->
        <div
          class="bg-gradient-to-r from-pastel-500 to-pastel-600 p-8 text-center"
        >
          <div class="text-5xl mb-4">💊</div>
          <h1 class="text-3xl font-bold text-white">Pills Paradise</h1>
          <p class="text-pastel-100 mt-2">Bem-vindo de volta!</p>
        </div>

        <!-- Conteúdo -->
        <div class="p-8">
          <form @submit.prevent="login" class="space-y-4">
            <!-- Email -->
            <div>
              <label class="block text-pastel-800 font-semibold mb-2"
                >Email</label
              >
              <input
                v-model="formulario.email"
                type="email"
                placeholder="seu@email.com"
                class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition bg-pastel-50"
              />
            </div>

            <!-- Senha -->
            <div>
              <label class="block text-pastel-800 font-semibold mb-2"
                >Senha</label
              >
              <input
                v-model="formulario.senha"
                type="password"
                placeholder="Sua senha"
                class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition bg-pastel-50"
              />
            </div>

            <!-- Lembrar -->
            <div class="flex items-center justify-between">
              <label class="flex items-center gap-2">
                <input
                  v-model="formulario.lembrar"
                  type="checkbox"
                  class="w-4 h-4"
                />
                <span class="text-pastel-700 text-sm">Lembrar de mim</span>
              </label>
              <a
                href="#"
                class="text-pastel-600 hover:underline text-sm font-semibold"
              >
                Esqueci a senha
              </a>
            </div>

            <!-- Mensagem de Erro -->
            <div
              v-if="mensagemErro"
              class="bg-red-100 border-2 border-red-300 text-red-700 px-4 py-3 rounded-lg"
            >
              {{ mensagemErro }}
            </div>

            <!-- Botão Submit -->
            <button
              type="submit"
              :disabled="carregando"
              class="w-full bg-gradient-to-r from-pastel-500 to-pastel-600 hover:from-pastel-600 hover:to-pastel-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition transform hover:scale-105"
            >
              {{ carregando ? 'Entrando...' : 'Fazer Login' }}
            </button>
          </form>

          <!-- Divider -->
          <div class="relative my-6">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-pastel-300"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-pastel-600">ou</span>
            </div>
          </div>

          <!-- Link para Cadastro -->
          <p class="text-center text-pastel-700">
            Não tem conta?
            <NuxtLink
              to="/cadastro"
              class="text-pastel-600 font-bold hover:underline"
            >
              Cadastre-se
            </NuxtLink>
          </p>
        </div>
      </div>

      <!-- Demo Info -->
      <div
        class="mt-6 bg-pastel-100 rounded-lg p-4 text-center text-sm text-pastel-800"
      >
        <p class="font-semibold mb-2">🧪 Dados de Teste:</p>
        <p>
          Email: <code class="bg-white px-2 py-1 rounded">teste@email.com</code>
        </p>
        <p>Senha: <code class="bg-white px-2 py-1 rounded">123456</code></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const router = useRouter()
const { login: loginUsuario } = useAuth()

const formulario = ref({
  email: 'teste@email.com',
  senha: '123456',
  lembrar: false,
})

const mensagemErro = ref('')
const carregando = ref(false)

const login = async () => {
  mensagemErro.value = ''
  carregando.value = true

  try {
    await loginUsuario(formulario.value.email, formulario.value.senha)
    await router.push('/')
  } catch (error: any) {
    mensagemErro.value = error.message || 'Erro ao fazer login'
  } finally {
    carregando.value = false
  }
}

onMounted(async () => {
  // Criar usuário de teste se não existir
  try {
    await loginUsuario('teste@email.com', '123456')
    // se não jogar erro, já existe — faç logout silencioso
    const { logout } = useAuth()
    logout()
  } catch {
    try {
      const { registrar } = useAuth()
      await registrar('Usuário Teste', 'teste@email.com', '123456')
      const { logout } = useAuth()
      logout()
    } catch {
      // já existe no banco
    }
  }
})
</script>
