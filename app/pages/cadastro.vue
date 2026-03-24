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
          <p class="text-pastel-100 mt-2">Criar sua conta</p>
        </div>

        <!-- Conteúdo -->
        <div class="p-8">
          <form @submit.prevent="registrar" class="space-y-4">
            <!-- Nome -->
            <div>
              <label class="block text-pastel-800 font-semibold mb-2"
                >Nome Completo</label
              >
              <input
                v-model="formulario.nome"
                type="text"
                placeholder="Seu nome"
                class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition bg-pastel-50"
              />
              <p v-if="erros.nome" class="text-red-500 text-sm mt-1">
                {{ erros.nome }}
              </p>
            </div>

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
              <p v-if="erros.email" class="text-red-500 text-sm mt-1">
                {{ erros.email }}
              </p>
            </div>

            <!-- Telefone -->
            <div>
              <label class="block text-pastel-800 font-semibold mb-2"
                >Telefone</label
              >
              <input
                v-model="formulario.telefone"
                type="tel"
                placeholder="(11) 99999-9999"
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
                placeholder="Mínimo 6 caracteres"
                class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition bg-pastel-50"
              />
              <p v-if="erros.senha" class="text-red-500 text-sm mt-1">
                {{ erros.senha }}
              </p>
            </div>

            <!-- Confirmar Senha -->
            <div>
              <label class="block text-pastel-800 font-semibold mb-2"
                >Confirmar Senha</label
              >
              <input
                v-model="formulario.confirmaSenha"
                type="password"
                placeholder="Confirme sua senha"
                class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 transition bg-pastel-50"
              />
              <p v-if="erros.confirmaSenha" class="text-red-500 text-sm mt-1">
                {{ erros.confirmaSenha }}
              </p>
            </div>

            <!-- Termos -->
            <div class="flex items-center gap-2">
              <input
                v-model="formulario.termos"
                type="checkbox"
                id="termos"
                class="w-4 h-4"
              />
              <label for="termos" class="text-pastel-700 text-sm">
                Concordo com os termos e política de privacidade
              </label>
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
              {{ carregando ? 'Criando conta...' : 'Criar Conta' }}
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

          <!-- Link para Login -->
          <p class="text-center text-pastel-700">
            Já tem conta?
            <NuxtLink
              to="/login"
              class="text-pastel-600 font-bold hover:underline"
            >
              Faça login
            </NuxtLink>
          </p>
        </div>
      </div>

      <!-- Footer -->
      <div class="mt-6 text-center text-pastel-700 text-sm">
        <p>💊 Pills Paradise - Sua farmácia online</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'

const router = useRouter()
const { registrar: registrarUsuario } = useAuth()

const formulario = ref({
  nome: '',
  email: '',
  telefone: '',
  senha: '',
  confirmaSenha: '',
  termos: false,
})

const erros = ref({
  nome: '',
  email: '',
  senha: '',
  confirmaSenha: '',
})

const mensagemErro = ref('')
const carregando = ref(false)

const validar = () => {
  erros.value = { nome: '', email: '', senha: '', confirmaSenha: '' }
  let valido = true

  if (!formulario.value.nome.trim()) {
    erros.value.nome = 'Nome é obrigatório'
    valido = false
  }

  if (!formulario.value.email.includes('@')) {
    erros.value.email = 'Email inválido'
    valido = false
  }

  if (formulario.value.senha.length < 6) {
    erros.value.senha = 'Senha deve ter no mínimo 6 caracteres'
    valido = false
  }

  if (formulario.value.senha !== formulario.value.confirmaSenha) {
    erros.value.confirmaSenha = 'Senhas não correspondem'
    valido = false
  }

  if (!formulario.value.termos) {
    mensagemErro.value = 'Você deve aceitar os termos'
    valido = false
  }

  return valido
}

const registrar = async () => {
  mensagemErro.value = ''

  if (!validar()) {
    return
  }

  carregando.value = true

  try {
    await registrarUsuario(
      formulario.value.nome,
      formulario.value.email,
      formulario.value.senha,
      formulario.value.telefone,
    )
    await router.push('/')
  } catch (error: any) {
    mensagemErro.value = error.message || 'Erro ao crear conta'
  } finally {
    carregando.value = false
  }
}
</script>
