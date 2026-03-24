<template>
  <footer
    class="bg-gradient-to-r from-pastel-700 to-pastel-800 text-white mt-16"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <!-- Sobre -->
        <div>
          <h3 class="text-lg font-bold mb-4">💊 Pills Paradise</h3>
          <p class="text-pastel-100 text-sm">
            Sua farmácia online de confiança. Medicamentos de qualidade com
            segurança garantida.
          </p>
        </div>

        <!-- Links Rápidos -->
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
              <a href="#" class="text-pastel-100 hover:text-white transition">
                Contato
              </a>
            </li>
          </ul>
        </div>

        <!-- Atendimento -->
        <div>
          <h3 class="text-lg font-bold mb-4">Atendimento</h3>
          <ul class="space-y-2 text-sm text-pastel-100">
            <li>📞 1800-FARMACIA</li>
            <li>📧 contato@pillsparadise.com</li>
            <li>🕐 Seg-Sex: 9h às 19h</li>
          </ul>
        </div>

        <!-- Redes Sociais -->
        <div>
          <h3 class="text-lg font-bold mb-4">Siga-nos</h3>
          <div class="flex gap-4">
            <a
              href="#"
              class="text-pastel-100 hover:text-white transition hover:scale-110 text-2xl"
            >
              👍
            </a>
            <a
              href="#"
              class="text-pastel-100 hover:text-white transition hover:scale-110 text-2xl"
            >
              📷
            </a>
            <a
              href="#"
              class="text-pastel-100 hover:text-white transition hover:scale-110 text-2xl"
            >
              🐦
            </a>
          </div>
        </div>
      </div>

      <hr class="border-pastel-600 mb-6" />

      <!-- Copyright -->
      <div class="text-center text-pastel-200 text-sm">
        <p>&copy; 2026 Pills Paradise. Todos os direitos reservados.</p>
        <p class="mt-2 text-xs">
          ⚕️ Consulte sempre um profissional de saúde qualificado.
        </p>
      </div>
    </div>
  </footer>
</template>
