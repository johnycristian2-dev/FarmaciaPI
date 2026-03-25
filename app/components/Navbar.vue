<template>
  <nav
    class="bg-gradient-to-r from-pastel-200 to-pastel-300 shadow-lg sticky top-0 z-50"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <span
            class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-pastel-700 shadow-sm ring-1 ring-pastel-200 transition group-hover:-translate-y-0.5"
          >
            <Icon name="pill" size="22" />
          </span>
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
              aria-label="Buscar"
            >
              <Icon name="magnify" size="20" class="text-pastel-700" />
            </button>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <button
            @click="mostrarCarrinho = true"
            class="relative flex h-11 w-11 items-center justify-center rounded-full hover:bg-pastel-100 transition group text-pastel-800"
            title="Ver carrinho"
          >
            <Icon name="shopping-cart" size="22" />
            <span
              v-if="totalItens > 0"
              class="absolute -top-1 -right-1 bg-pastel-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ totalItens }}
            </span>
          </button>

          <div v-if="usuario" class="relative">
            <button
              @click="mostrarMenuUsuario = !mostrarMenuUsuario"
              class="flex h-11 w-11 items-center justify-center rounded-full hover:bg-pastel-100 transition text-pastel-800"
              :title="`Olá, ${usuario.name}`"
            >
              <Icon name="account-circle" size="23" />
            </button>
            <div
              v-if="mostrarMenuUsuario"
              class="absolute right-12 mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden z-40"
              @click.stop
            >
              <div class="p-4 bg-gradient-to-r from-pastel-200 to-pastel-300">
                <p class="font-bold text-pastel-900">{{ usuario.name }}</p>
                <p class="text-sm text-pastel-700">{{ usuario.email }}</p>
              </div>
              <NuxtLink
                to="/perfil"
                class="flex items-center gap-2 px-4 py-2 text-pastel-800 hover:bg-pastel-100 transition"
              >
                <Icon name="account-circle" size="18" />
                <span>Meu Perfil</span>
              </NuxtLink>
              <NuxtLink
                to="/pedidos"
                class="flex items-center gap-2 px-4 py-2 text-pastel-800 hover:bg-pastel-100 transition"
              >
                <Icon name="package-variant" size="18" />
                <span>Meus Pedidos</span>
              </NuxtLink>
              <NuxtLink
                v-if="isGerente"
                to="/gerente"
                class="flex items-center gap-2 px-4 py-2 text-pastel-800 hover:bg-pastel-100 transition"
              >
                <Icon name="store" size="18" />
                <span>Painel Gerente</span>
              </NuxtLink>
              <button
                @click="logout"
                class="flex w-full items-center gap-2 px-4 py-2 text-left text-pastel-800 hover:bg-pastel-100 transition"
              >
                <Icon name="logout" size="18" />
                <span>Sair</span>
              </button>
            </div>
          </div>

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

          <button
            @click="menuAberto = !menuAberto"
            class="md:hidden flex h-11 w-11 items-center justify-center rounded-full hover:bg-pastel-100 transition text-pastel-800"
            aria-label="Abrir menu"
          >
            <Icon name="menu" size="22" />
          </button>
        </div>
      </div>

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
            aria-label="Buscar"
          >
            <Icon name="magnify" size="20" class="text-pastel-700" />
          </button>
        </div>
      </div>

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
        <NuxtLink
          v-if="isGerente"
          to="/gerente"
          class="block px-4 py-2 text-pastel-800 hover:bg-pastel-100 rounded transition"
        >
          Painel Gerente
        </NuxtLink>
        <NuxtLink
          to="/politica-troca-reembolso"
          class="block px-4 py-2 text-pastel-800 hover:bg-pastel-100 rounded transition"
        >
          Troca e Reembolso
        </NuxtLink>
      </div>
    </div>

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
const route = useRoute()
const { totalItens } = useCarrinho()
const { usuario, isGerente, logout: logoutAuth } = useAuth()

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

watch(
  () => route.fullPath,
  () => {
    mostrarMenuUsuario.value = false
    menuAberto.value = false
  },
)
</script>
