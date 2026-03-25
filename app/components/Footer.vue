<template>
  <footer
    class="bg-gradient-to-r from-pastel-700 to-pastel-800 text-white mt-16"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div class="mb-4 flex items-center gap-3">
            <span
              class="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15"
            >
              <Icon name="pill" size="20" />
            </span>
            <h3 class="text-lg font-bold">Pills Paradise</h3>
          </div>
          <p class="text-pastel-100 text-sm">
            Sua farmácia online de confiança. Medicamentos de qualidade com
            segurança garantida.
          </p>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4">Links Rápidos</h3>
          <ul class="space-y-2 text-sm">
            <li>
              <NuxtLink
                to="/"
                class="text-pastel-100 hover:text-white transition"
              >
                Home
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/sobre"
                class="text-pastel-100 hover:text-white transition"
              >
                Sobre
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/politica-troca-reembolso"
                class="text-pastel-100 hover:text-white transition"
              >
                Troca e Reembolso
              </NuxtLink>
            </li>
            <li>
              <a href="#" class="text-pastel-100 hover:text-white transition">
                Contato
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4">Atendimento</h3>
          <ul class="space-y-2 text-sm text-pastel-100">
            <li class="flex items-center gap-2">
              <Icon name="phone" size="16" />
              <span>1800-FARMACIA</span>
            </li>
            <li class="flex items-center gap-2">
              <Icon name="email" size="16" />
              <span>contato@pillsparadise.com</span>
            </li>
            <li class="flex items-center gap-2">
              <Icon name="clock" size="16" />
              <span>Seg-Sex: 9h às 19h</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-bold mb-4">Siga-nos</h3>
          <div class="flex gap-4">
            <a
              href="#"
              class="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-pastel-100 transition hover:bg-white/20 hover:text-white"
              aria-label="Facebook"
            >
              <Icon name="facebook" size="18" />
            </a>
            <a
              href="#"
              class="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-pastel-100 transition hover:bg-white/20 hover:text-white"
              aria-label="Instagram"
            >
              <Icon name="instagram" size="18" />
            </a>
            <a
              href="#"
              class="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-pastel-100 transition hover:bg-white/20 hover:text-white"
              aria-label="Twitter"
            >
              <Icon name="twitter" size="18" />
            </a>
          </div>
        </div>
      </div>

      <hr class="border-pastel-600 mb-6" />

      <div class="text-center text-pastel-200 text-sm">
        <p>&copy; 2026 Pills Paradise. Todos os direitos reservados.</p>
        <p class="mt-2 flex items-center justify-center gap-2 text-xs">
          <Icon name="shield-check" size="14" />
          <span>Consulte sempre um profissional de saúde qualificado.</span>
        </p>
      </div>
    </div>
  </footer>
</template>
