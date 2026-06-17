<template>
  <nav
    class="navbar-shell sticky top-0 z-50 border-b border-slate-200/70 bg-white/88 backdrop-blur-xl"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex min-h-[4.75rem] items-center justify-between gap-3 py-3">
        <NuxtLink
          to="/"
          class="logo-link group flex items-center gap-3 rounded-2xl px-1 py-1.5"
        >
          <span
            class="brand-mark flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg"
          >
            <Icon name="pill" size="21" />
          </span>
          <span>
            <strong
              class="block text-[1.05rem] font-bold tracking-tight text-slate-900"
              >Pills Paradise</strong
            >
            <small class="text-[11px] tracking-[0.18em] text-slate-500"
              >MARKETPLACE HEALTH</small
            >
          </span>
        </NuxtLink>

        <div class="hidden flex-1 items-center justify-center gap-2 lg:flex">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="nav-link rounded-full px-4 py-2 text-sm font-semibold text-slate-600"
            :class="route.path === item.to ? 'bg-teal-100 text-teal-800' : ''"
          >
            {{ item.label }}
          </NuxtLink>
        </div>

        <div class="hidden max-w-md flex-1 md:flex">
          <div class="search-shell relative w-full">
            <input
              v-model="searchTerm"
              @keyup.enter="buscar"
              type="text"
              placeholder="Buscar medicamentos, vitaminas, marcas..."
              class="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-4 pr-11 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
            />
            <button
              @click="buscar"
              class="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-200 hover:text-slate-800 search-btn"
              aria-label="Buscar"
            >
              <Icon name="magnify" size="18" />
            </button>
          </div>
        </div>

        <div class="flex items-center gap-2 sm:gap-3">
          <button
            @click="mostrarCarrinho = true"
            class="icon-btn relative flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm"
            title="Ver carrinho"
          >
            <Icon name="shopping-cart" size="20" />
            <span
              v-if="totalItens > 0"
              class="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-600 px-1 text-[10px] font-bold text-white"
            >
              {{ totalItens }}
            </span>
          </button>

          <div v-if="usuario" class="relative">
            <button
              @click="mostrarMenuUsuario = !mostrarMenuUsuario"
              class="icon-btn flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm"
              :title="`Olá, ${usuario.name}`"
            >
              <Icon name="account-circle" size="22" />
            </button>
            <transition name="dropdown-fade">
              <div
                v-if="mostrarMenuUsuario"
                class="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                @click.stop
              >
                <div
                  class="bg-gradient-to-r from-[#154c79] to-[#0f766e] p-4 text-white"
                >
                  <p class="font-semibold">{{ usuario.name }}</p>
                  <p class="text-xs text-slate-100">{{ usuario.email }}</p>
                </div>
                <NuxtLink to="/perfil" class="menu-link">
                  <Icon name="account-circle" size="18" />
                  <span>Meu Perfil</span>
                </NuxtLink>
                <NuxtLink to="/pedidos" class="menu-link">
                  <Icon name="package-variant" size="18" />
                  <span>Meus Pedidos</span>
                </NuxtLink>
                <NuxtLink v-if="isAdmin" to="/admin" class="menu-link">
                  <Icon name="warehouse" size="18" />
                  <span>Painel Admin</span>
                </NuxtLink>
                <NuxtLink v-if="isGerente" to="/gerente" class="menu-link">
                  <Icon name="store" size="18" />
                  <span>Painel Gerente</span>
                </NuxtLink>
                <button
                  @click="logout"
                  class="menu-link w-full text-left text-rose-700 hover:bg-rose-50"
                >
                  <Icon name="logout" size="18" />
                  <span>Sair</span>
                </button>
              </div>
            </transition>
          </div>

          <div v-else class="hidden gap-2 md:flex">
            <NuxtLink
              to="/login"
              class="action-btn rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Login
            </NuxtLink>
            <NuxtLink
              to="/cadastro"
              class="action-btn-primary rounded-full bg-[#12395b] px-4 py-2 text-sm font-semibold text-white"
            >
              Criar conta
            </NuxtLink>
          </div>

          <button
            @click="menuAberto = !menuAberto"
            class="icon-btn flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden"
            aria-label="Abrir menu"
          >
            <Icon :name="menuAberto ? 'close' : 'menu'" size="20" />
          </button>
        </div>
      </div>

      <div class="pb-3 md:hidden">
        <div class="relative">
          <input
            v-model="searchTerm"
            @keyup.enter="buscar"
            type="text"
            placeholder="Buscar medicamentos..."
            class="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-4 pr-11 text-sm text-slate-700 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
          />
          <button
            @click="buscar"
            class="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-500"
            aria-label="Buscar"
          >
            <Icon name="magnify" size="18" />
          </button>
        </div>
      </div>

      <transition name="mobile-reveal">
        <div
          v-if="menuAberto"
          class="mb-3 space-y-1 rounded-2xl border border-slate-200 bg-white p-3 lg:hidden"
        >
          <NuxtLink
            v-for="item in navItems"
            :key="`mobile-${item.to}`"
            :to="item.to"
            class="mobile-link block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700"
          >
            {{ item.label }}
          </NuxtLink>
          <NuxtLink
            v-if="!usuario"
            to="/login"
            class="mobile-link block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700"
          >
            Login
          </NuxtLink>
          <NuxtLink
            v-if="!usuario"
            to="/cadastro"
            class="block rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white"
          >
            Criar conta
          </NuxtLink>
          <NuxtLink
            v-if="isAdmin"
            to="/admin"
            class="mobile-link block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700"
          >
            Painel Admin
          </NuxtLink>
          <NuxtLink
            v-if="isGerente"
            to="/gerente"
            class="mobile-link block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700"
          >
            Painel Gerente
          </NuxtLink>
        </div>
      </transition>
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
const { usuario, isAdmin, isGerente, logout: logoutAuth } = useAuth()

const searchTerm = ref('')
const menuAberto = ref(false)
const mostrarCarrinho = ref(false)
const mostrarMenuUsuario = ref(false)
const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Sobre', to: '/sobre' },
  { label: 'Trocas e Reembolso', to: '/politica-troca-reembolso' },
]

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

<style scoped>
.navbar-shell {
  animation: navSlide 0.62s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.brand-mark {
  background: linear-gradient(135deg, #12395b, #0f766e);
  transition:
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.logo-link {
  transition:
    background-color 0.25s ease,
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.logo-link:hover {
  background: linear-gradient(
    120deg,
    rgba(14, 116, 144, 0.08),
    rgba(15, 118, 110, 0.08)
  );
  transform: translateY(-1px);
}

.logo-link:hover .brand-mark {
  transform: translateY(-1px) scale(1.04);
  box-shadow: 0 14px 28px -14px rgba(15, 118, 110, 0.6);
}

.nav-link {
  position: relative;
  overflow: hidden;
  transition:
    color 0.22s ease,
    background-color 0.22s ease,
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 26%;
  right: 26%;
  bottom: 5px;
  height: 2px;
  background: linear-gradient(90deg, #0e7490, #0f766e);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.26s ease;
}

.nav-link:hover {
  background: #eff9f9;
  color: #0f5f67;
  transform: translateY(-1px);
}

.nav-link:hover::after {
  transform: scaleX(1);
}

.search-shell {
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.search-shell:focus-within {
  transform: translateY(-1px);
}

.search-btn {
  transition:
    transform 0.22s ease,
    background-color 0.22s ease;
}

.search-btn:hover {
  transform: translateY(-50%) scale(1.08);
}

.icon-btn {
  transition:
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.22s ease,
    color 0.22s ease,
    box-shadow 0.22s ease;
}

.icon-btn:hover {
  transform: translateY(-2px);
  border-color: #5eead4;
  color: #0f766e;
  box-shadow: 0 12px 24px -16px rgba(15, 118, 110, 0.55);
}

.action-btn,
.action-btn-primary,
.mobile-link {
  transition:
    transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.22s ease,
    color 0.22s ease,
    background-color 0.22s ease,
    box-shadow 0.22s ease;
}

.action-btn:hover {
  transform: translateY(-1px);
  border-color: #5eead4;
  color: #0f766e;
  background: #eff9f9;
}

.action-btn-primary:hover {
  transform: translateY(-2px);
  background: #0f2e49;
  box-shadow: 0 14px 26px -16px rgba(15, 46, 73, 0.65);
}

.mobile-link:hover {
  background: #eff9f9;
  color: #0f766e;
  transform: translateX(2px);
}

.menu-link {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 0.95rem;
  color: #243d35;
  font-weight: 600;
  transition: background-color 0.2s ease;
}

.menu-link:hover {
  background: #eef9f8;
  transform: translateX(2px);
}

:is(
  .nav-link,
  .icon-btn,
  .action-btn,
  .action-btn-primary,
  .mobile-link,
  .logo-link
):focus-visible {
  outline: 2px solid #0f766e;
  outline-offset: 2px;
}

.dropdown-fade-enter-active,
.dropdown-fade-leave-active,
.mobile-reveal-enter-active,
.mobile-reveal-leave-active {
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.mobile-reveal-enter-from,
.mobile-reveal-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@keyframes navSlide {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .brand-mark,
  .logo-link,
  .nav-link,
  .search-shell,
  .search-btn,
  .icon-btn,
  .action-btn,
  .action-btn-primary,
  .mobile-link,
  .menu-link {
    transition: none !important;
  }

  .logo-link:hover,
  .nav-link:hover,
  .icon-btn:hover,
  .action-btn:hover,
  .action-btn-primary:hover,
  .mobile-link:hover,
  .menu-link:hover {
    transform: none !important;
  }
}
</style>
