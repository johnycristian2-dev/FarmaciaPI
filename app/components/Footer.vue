<template>
  <footer
    class="mt-20 border-t border-[#12395b]/20 bg-[#0c2338] text-slate-100"
  >
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <div class="mb-4 flex items-center gap-3">
            <span
              class="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-900/30"
            >
              <Icon name="pill" size="20" />
            </span>
            <div>
              <h3 class="text-lg font-bold tracking-tight">Pills Paradise</h3>
              <p class="text-[11px] tracking-[0.16em] text-slate-300">
                MARKETPLACE HEALTH
              </p>
            </div>
          </div>
          <p class="max-w-sm text-sm leading-6 text-slate-300">
            Plataforma de farmácia digital com foco em conveniência, curadoria
            de produtos e experiência de compra segura para o dia a dia.
          </p>
        </div>

        <div class="lg:col-span-2">
          <h4
            class="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-300"
          >
            Navegação
          </h4>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/" class="footer-link">Início</NuxtLink></li>
            <li><NuxtLink to="/sobre" class="footer-link">Sobre</NuxtLink></li>
            <li>
              <NuxtLink to="/pedidos" class="footer-link">Pedidos</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/politica-troca-reembolso" class="footer-link"
                >Trocas e Reembolso</NuxtLink
              >
            </li>
          </ul>
        </div>

        <div class="lg:col-span-3">
          <h4
            class="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-300"
          >
            Atendimento
          </h4>
          <ul class="space-y-3 text-sm text-slate-300">
            <li class="flex items-center gap-2">
              <Icon name="phone" size="16" /><span>0800 123 4567</span>
            </li>
            <li class="flex items-center gap-2">
              <Icon name="email" size="16" /><span
                >suporte@pillsparadise.com</span
              >
            </li>
            <li class="flex items-center gap-2">
              <Icon name="clock" size="16" /><span>Seg a Sab, 08h as 22h</span>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-3">
          <h4
            class="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-slate-300"
          >
            Confianca
          </h4>
          <div
            class="space-y-2 rounded-2xl border border-[#1f4464] bg-[#12395b] p-4 text-sm text-slate-200"
          >
            <p class="flex items-center gap-2">
              <Icon name="shield-check" size="16" /><span
                >Checkout criptografado</span
              >
            </p>
            <p class="flex items-center gap-2">
              <Icon name="truck" size="16" /><span>Entrega rastreavel</span>
            </p>
            <p class="flex items-center gap-2">
              <Icon name="package-variant" size="16" /><span
                >Curadoria profissional</span
              >
            </p>
          </div>
        </div>
      </div>

      <div
        class="mt-10 flex flex-col gap-3 border-t border-[#1f4464] pt-6 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© 2026 Pills Paradise. Todos os direitos reservados.</p>
        <p>
          Consulte sempre um profissional de saude qualificado antes do uso de
          medicamentos.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-link {
  color: #d9e7f4;
  transition: color 0.2s ease;
}

.footer-link:hover {
  color: #5eead4;
}
</style>
