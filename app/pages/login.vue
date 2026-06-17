<template>
  <div class="relative min-h-screen overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
    <div
      class="orb-left pointer-events-none absolute -left-16 top-24 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
    ></div>
    <div
      class="orb-right pointer-events-none absolute -right-16 bottom-14 h-80 w-80 rounded-full bg-teal-100/40 blur-3xl"
    ></div>

    <div
      class="login-shell relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-teal-100 bg-white shadow-[0_35px_80px_-42px_rgba(15,23,42,0.4)] lg:grid-cols-2"
    >
      <div class="login-mesh absolute inset-0"></div>

      <aside class="relative hidden flex-col justify-between p-10 lg:flex">
        <div>
          <p
            class="inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-bold tracking-[0.16em] text-teal-800"
          >
            PORTAL DO CLIENTE
          </p>
          <h1 class="mt-5 text-4xl font-extrabold leading-tight text-slate-900">
            Acesse sua conta da farmácia com segurança e praticidade
          </h1>
          <p class="mt-4 max-w-md text-sm leading-7 text-slate-600">
            Entre para acompanhar seus pedidos, consultar o histórico de compras
            e receber atendimento quando precisar.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-2xl border border-slate-200 bg-white p-4">
            <p class="text-xs uppercase tracking-[0.1em] text-slate-500">
              Prazo medio
            </p>
            <p class="mt-1 text-2xl font-bold text-slate-900">24h</p>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-white p-4">
            <p class="text-xs uppercase tracking-[0.1em] text-slate-500">
              Avaliacao
            </p>
            <p class="mt-1 text-2xl font-bold text-slate-900">4.9/5</p>
          </div>
          <div
            class="col-span-2 rounded-2xl border border-slate-200 bg-slate-900 p-4 text-white"
          >
            <p class="text-xs uppercase tracking-[0.14em] text-slate-300">
              Atendimento confiável
            </p>
            <p class="mt-2 text-sm text-slate-200">
              Seus dados ficam protegidos e nossa equipe está pronta para
              ajudar.
            </p>
          </div>
        </div>
      </aside>

      <section class="relative p-6 sm:p-10">
        <div class="mb-8 lg:hidden">
          <p
            class="inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-xs font-bold tracking-[0.16em] text-teal-800"
          >
            PORTAL DO CLIENTE
          </p>
          <h1 class="mt-2 text-3xl font-extrabold text-slate-900">
            Entrar na sua conta
          </h1>
        </div>

        <div class="mb-6 hidden items-center gap-3 lg:flex">
          <span
            class="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white"
          >
            <Icon name="pill" size="20" />
          </span>
          <div>
            <p class="text-sm font-semibold text-slate-800">Pills Paradise</p>
            <p class="text-xs text-slate-500">Acesso de cliente</p>
          </div>
        </div>

        <form
          @submit.prevent="login"
          class="login-form space-y-4 rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-[0_20px_50px_-36px_rgba(15,23,42,0.35)] sm:p-6"
        >
          <div>
            <label class="mb-2 block text-sm font-semibold text-slate-700"
              >Email</label
            >
            <input
              v-model="formulario.email"
              type="email"
              placeholder="seu@email.com"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition duration-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
            />
          </div>

          <div>
            <label class="mb-2 block text-sm font-semibold text-slate-700"
              >Senha</label
            >
            <input
              v-model="formulario.senha"
              type="password"
              placeholder="Sua senha"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition duration-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
            />
          </div>

          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 text-sm text-slate-600">
              <input
                v-model="formulario.lembrar"
                type="checkbox"
                class="h-4 w-4 rounded border-slate-300"
              />
              <span>Lembrar de mim</span>
            </label>
            <a
              href="#"
              class="text-sm font-semibold text-teal-700 transition hover:text-teal-800"
              >Esqueci a senha</a
            >
          </div>

          <div
            v-if="mensagemErro"
            class="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {{ mensagemErro }}
          </div>

          <button
            type="submit"
            :disabled="carregando"
            class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#12395b] py-3.5 font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#0f2e49] disabled:opacity-50"
          >
            <Icon name="login" size="18" />
            <span>{{ carregando ? 'Entrando...' : 'Fazer login' }}</span>
          </button>
        </form>

        <div
          class="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-slate-400"
        >
          <span class="h-px flex-1 bg-slate-200"></span>
          <span>ou</span>
          <span class="h-px flex-1 bg-slate-200"></span>
        </div>

        <p class="text-center text-sm text-slate-600">
          Nao tem conta?
          <NuxtLink
            to="/cadastro"
            class="font-bold text-teal-700 transition hover:text-teal-800"
          >
            Cadastre-se
          </NuxtLink>
        </p>

        <div
          class="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600"
        >
          <p class="mb-1 font-semibold text-slate-800">Acesso de gerente</p>
          <p>
            Email:
            <strong class="text-slate-900">johnycristian2@gmail.com</strong>
          </p>
          <p>Senha: <strong class="text-slate-900">123johny</strong></p>
        </div>

        <div
          class="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600"
        >
          <p class="mb-1 font-semibold text-slate-800">Acesso admin</p>
          <p>Email: <strong class="text-slate-900">admin@teste.com</strong></p>
          <p>Senha: <strong class="text-slate-900">123johny</strong></p>
        </div>
      </section>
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
    const user = await loginUsuario(
      formulario.value.email,
      formulario.value.senha,
    )

    if (user?.role === 'ADMIN') {
      await router.push('/admin')
    } else if (user?.role === 'GERENTE') {
      await router.push('/gerente')
    } else {
      await router.push('/perfil')
    }
  } catch (error: any) {
    mensagemErro.value = error.message || 'Erro ao fazer login'
  } finally {
    carregando.value = false
  }
}
</script>

<style scoped>
.login-shell {
  animation: loginRise 0.62s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.login-mesh {
  background:
    radial-gradient(
      circle at 18% 18%,
      rgba(16, 185, 129, 0.13),
      transparent 36%
    ),
    radial-gradient(
      circle at 18% 18%,
      rgba(14, 116, 144, 0.12),
      transparent 36%
    ),
    radial-gradient(
      circle at 84% 20%,
      rgba(15, 118, 110, 0.08),
      transparent 42%
    ),
    linear-gradient(
      120deg,
      rgba(255, 255, 255, 0.95),
      rgba(247, 250, 248, 0.92)
    );
}

.orb-left {
  animation: floatOrbLeft 11s ease-in-out infinite;
}

.orb-right {
  animation: floatOrbRight 12s ease-in-out infinite;
}

@keyframes floatOrbLeft {
  0%,
  100% {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(10px, -6px, 0);
  }
}

@keyframes floatOrbRight {
  0%,
  100% {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(-12px, 8px, 0);
  }
}

@keyframes loginRise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .login-shell,
  .orb-left,
  .orb-right {
    animation: none;
  }
}
</style>
