<template>
  <nav
    class="bg-gradient-to-r from-pastel-200 to-pastel-300 shadow-lg sticky top-0 z-50"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <span class="text-3xl">💊</span>
          <span
            class="font-bold text-xl text-pastel-800 group-hover:text-pastel-600 transition"
          >
            Pills Paradise
          </span>
        </NuxtLink>

        <!-- Central - Search -->
        <div class="hidden md:flex flex-1 max-w-md mx-8">
          <div class="relative w-full">
            <input
              v-model="searchTerm"
              @keyup.enter="buscar"
              type="text"
              placeholder="Buscar medicamentos..."
              class="w-full px-4 py-2 rounded-full bg-white text-pastel-900 placeholder-pastel-400 focus:outline-none focus:ring-2 focus:ring-pastel-500"
            />
            <button
              @click="buscar"
              class="absolute right-1 top-1/2 -translate-y-1/2 p-2 hover:bg-pastel-100 rounded-full transition"
            >
              🔍
            </button>
          </div>
        </div>

        <!-- Right - Cart, Profile & Menu -->
        <div class="flex items-center gap-4">
          <!-- Cart Button -->
          <button
            @click="mostrarCarrinho = true"
            class="relative p-2 rounded-full hover:bg-pastel-100 transition group"
            title="Ver carrinho"
          >
            🛒
            <span
              v-if="totalItens > 0"
              class="absolute -top-1 -right-1 bg-pastel-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ totalItens }}
            </span>
          </button>

          <!-- Profile Button -->
          <div v-if="usuario" class="relative">
            <button
              @click="mostrarMenuUsuario = !mostrarMenuUsuario"
              class="p-2 rounded-full hover:bg-pastel-100 transition"
              :title="`Olá, ${usuario.name}`"
            >
              👤
            </button>
            <div
              v-if="mostrarMenuUsuario"
              class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden z-40"
              @click.stop
            >
              <div class="p-4 bg-gradient-to-r from-pastel-200 to-pastel-300">
                <p class="font-bold text-pastel-900">{{ usuario.name }}</p>
                <p class="text-sm text-pastel-700">{{ usuario.email }}</p>
              </div>
              <NuxtLink
                to="/perfil"
                class="block px-4 py-2 text-pastel-800 hover:bg-pastel-100 transition"
              >
                👤 Meu Perfil
              </NuxtLink>
              <NuxtLink
                to="/pedidos"
                class="block px-4 py-2 text-pastel-800 hover:bg-pastel-100 transition"
              >
                📦 Meus Pedidos
              </NuxtLink>
              <button
                @click="logout"
                class="w-full text-left px-4 py-2 text-pastel-800 hover:bg-pastel-100 transition"
              >
                🚪 Sair
              </button>
            </div>
          </div>

          <!-- Login/Cadastro Buttons -->
          <div v-else class="hidden md:flex gap-2">
            <NuxtLink
              to="/login"
              class="px-4 py-2 text-pastel-800 hover:bg-pastel-100 rounded-lg transition font-semibold"
            >
              Login
            </NuxtLink>
            <NuxtLink
              to="/cadastro"
              class="px-4 py-2 bg-pastel-500 hover:bg-pastel-600 text-white rounded-lg transition font-semibold"
            >
              Cadastro
            </NuxtLink>
          </div>

          <!-- Menu Mobile -->
          <button
            @click="menuAberto = !menuAberto"
            class="md:hidden p-2 rounded-full hover:bg-pastel-100 transition"
          >
            ☰
          </button>
        </div>
      </div>

      <!-- Search Mobile -->
      <div class="md:hidden pb-4">
        <div class="relative">
          <input
            v-model="searchTerm"
            @keyup.enter="buscar"
            type="text"
            placeholder="Buscar medicamentos..."
            class="w-full px-4 py-2 rounded-full bg-white text-pastel-900 placeholder-pastel-400 focus:outline-none focus:ring-2 focus:ring-pastel-500"
          />
          <button
            @click="buscar"
            class="absolute right-1 top-1/2 -translate-y-1/2 p-2 hover:bg-pastel-100 rounded-full transition"
          >
            🔍
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="menuAberto"
        class="md:hidden pb-4 space-y-2 border-t border-pastel-400"
      >
        <NuxtLink
          to="/"
          class="block px-4 py-2 text-pastel-800 hover:bg-pastel-100 rounded transition"
        >
          Home
        </NuxtLink>
        <NuxtLink
          v-if="!usuario"
          to="/login"
          class="block px-4 py-2 text-pastel-800 hover:bg-pastel-100 rounded transition"
        >
          Login
        </NuxtLink>
        <NuxtLink
          v-if="!usuario"
          to="/cadastro"
          class="block px-4 py-2 text-pastel-800 hover:bg-pastel-100 rounded transition"
        >
          Cadastro
        </NuxtLink>
        <NuxtLink
          to="/sobre"
          class="block px-4 py-2 text-pastel-800 hover:bg-pastel-100 rounded transition"
        >
          Sobre
        </NuxtLink>
      </div>
    </div>

    <!-- Cart Modal -->
    <ClientOnly>
      <Teleport to="body">
        <CarrinhoModal
          v-if="mostrarCarrinho"
          @close="mostrarCarrinho = false"
        />
      </Teleport>
    </ClientOnly>
  </nav>
</template>

<script setup lang="ts">
import { useCarrinho } from '~/composables/useCarrinho'
import { useAuth } from '~/composables/useAuth'

const router = useRouter()
const { totalItens } = useCarrinho()
const { usuario, logout: logoutAuth } = useAuth()

const searchTerm = ref('')
const menuAberto = ref(false)
const mostrarCarrinho = ref(false)
const mostrarMenuUsuario = ref(false)

const buscar = () => {
  const termo = searchTerm.value.trim()
  if (termo) {
    router.push({
      path: '/',
      query: { busca: termo },
    })
    searchTerm.value = ''
    menuAberto.value = false
  }
}

const logout = () => {
  logoutAuth()
  mostrarMenuUsuario.value = false
  router.push('/')
}
</script>
