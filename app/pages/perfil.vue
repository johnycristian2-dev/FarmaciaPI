<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div v-if="usuario" class="space-y-8">
      <!-- Header -->
      <div
        class="bg-gradient-to-r from-pastel-200 to-pastel-300 rounded-2xl p-8"
      >
        <div class="flex items-center gap-6">
          <div
            class="h-20 w-20 rounded-full bg-pastel-100 border border-pastel-300 flex items-center justify-center text-pastel-700 text-3xl font-semibold"
          >
            {{ usuario.name?.charAt(0)?.toUpperCase() || 'U' }}
          </div>
          <div>
            <h1 class="text-4xl font-bold text-pastel-900">
              {{ usuario.name }}
            </h1>
            <p class="text-pastel-700">{{ usuario.email }}</p>
            <p class="text-sm text-pastel-600 mt-2">
              Membro desde
              {{ new Date(usuario.dataCadastro).toLocaleDateString('pt-BR') }}
            </p>
          </div>
        </div>
      </div>

      <!-- Informações -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          class="bg-white rounded-xl shadow-md p-6 border-l-4 border-pastel-500"
        >
          <p class="text-pastel-600 text-sm mb-1">Pedidos Realizados</p>
          <p class="text-4xl font-bold text-pastel-900">
            {{ pedidosUsuario.length }}
          </p>
        </div>
        <div
          class="bg-white rounded-xl shadow-md p-6 border-l-4 border-pastel-500"
        >
          <p class="text-pastel-600 text-sm mb-1">Gasto Total</p>
          <p class="text-2xl font-bold text-pastel-900">
            {{ formatarMoeda(gastosTotal) }}
          </p>
        </div>
        <div
          class="bg-white rounded-xl shadow-md p-6 border-l-4 border-pastel-500"
        >
          <p class="text-pastel-600 text-sm mb-1">Conta</p>
          <p class="text-sm text-pastel-700">Ativa</p>
        </div>
      </div>

      <!-- Endereço Principal -->
      <div class="bg-white rounded-xl shadow-md p-6">
        <h2 class="text-2xl font-bold text-pastel-900 mb-4">
          Endereço principal
        </h2>
        <div
          v-if="usuario.enderecoPrincipal"
          class="bg-pastel-50 p-4 rounded-lg"
        >
          <p class="font-semibold text-pastel-900">
            {{ usuario.enderecoPrincipal.endereco }},
            {{ usuario.enderecoPrincipal.numero }}
          </p>
          <p class="text-pastel-700">
            {{ usuario.enderecoPrincipal.cidade }},
            {{ usuario.enderecoPrincipal.estado }}
          </p>
          <p class="text-pastel-600">
            CEP: {{ usuario.enderecoPrincipal.cep }}
          </p>
        </div>
        <div v-else class="text-pastel-600 italic">
          Nenhum endereço cadastrado ainda.
        </div>
      </div>

      <!-- Ações -->
      <div class="flex gap-4">
        <button
          @click="mostraFormularioEdicao = !mostraFormularioEdicao"
          class="px-6 py-3 bg-pastel-500 hover:bg-pastel-600 text-white font-bold rounded-lg transition"
        >
          Editar perfil
        </button>
        <NuxtLink
          to="/pedidos"
          class="px-6 py-3 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-bold rounded-lg transition"
        >
          Ver pedidos
        </NuxtLink>
      </div>

      <!-- Formulário de Edição -->
      <div
        v-if="mostraFormularioEdicao"
        class="bg-white rounded-xl shadow-md p-6"
      >
        <h3 class="text-xl font-bold text-pastel-900 mb-4">Editar Perfil</h3>
        <form @submit.prevent="salvarPerfil" class="space-y-4">
          <div>
            <label class="block text-pastel-800 font-semibold mb-2">Nome</label>
            <input
              v-model="formularioEdicao.name"
              type="text"
              class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 bg-pastel-50"
            />
          </div>
          <div>
            <label class="block text-pastel-800 font-semibold mb-2"
              >Telefone</label
            >
            <input
              v-model="formularioEdicao.telefone"
              type="tel"
              class="w-full px-4 py-2 border-2 border-pastel-200 rounded-lg focus:outline-none focus:border-pastel-500 bg-pastel-50"
            />
          </div>
          <div class="flex gap-2">
            <button
              type="submit"
              class="flex-1 bg-pastel-500 hover:bg-pastel-600 text-white font-bold py-2 rounded-lg transition"
            >
              Salvar
            </button>
            <button
              type="button"
              @click="mostraFormularioEdicao = false"
              class="flex-1 bg-pastel-200 hover:bg-pastel-300 text-pastel-900 font-bold py-2 rounded-lg transition"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Não autenticado -->
    <div v-else class="text-center py-12">
      <h1 class="text-3xl font-bold text-pastel-700 mb-2">Acesso Restrito</h1>
      <p class="text-pastel-600 mb-6">
        Você precisa estar autenticado para ver seu perfil.
      </p>
      <NuxtLink
        to="/login"
        class="inline-block bg-gradient-to-r from-pastel-500 to-pastel-600 text-white font-bold py-3 px-8 rounded-lg hover:from-pastel-600 hover:to-pastel-700 transition"
      >
        Fazer Login
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuth } from '~/composables/useAuth'
import { formatarMoeda } from '~/utils/formatters'

const { usuario, atualizarPerfil } = useAuth()

const mostraFormularioEdicao = ref(false)

const formularioEdicao = ref({
  name: usuario.value?.name || '',
  telefone: usuario.value?.telefone || '',
})

const pedidosUsuario = computed(() => {
  const pedidos = JSON.parse(localStorage.getItem('pedidos') || '[]')
  return pedidos.filter((p: any) => p.cliente.email === usuario.value?.email)
})

const gastosTotal = computed(() => {
  return pedidosUsuario.value.reduce((acc: number, p: any) => acc + p.total, 0)
})

const salvarPerfil = () => {
  atualizarPerfil({
    name: formularioEdicao.value.name,
    telefone: formularioEdicao.value.telefone,
  })
  mostraFormularioEdicao.value = false
  alert('Perfil atualizado com sucesso.')
}

onMounted(() => {
  if (usuario.value) {
    formularioEdicao.value = {
      name: usuario.value.name,
      telefone: usuario.value.telefone || '',
    }
  }
})
</script>
