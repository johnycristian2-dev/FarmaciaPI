<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <h1 class="text-4xl font-bold text-pastel-900 mb-4 text-center">
      🔁 Política de Troca e Reembolso
    </h1>
    <p class="text-center text-pastel-700 mb-10">
      Regras claras para facilitar sua experiência de compra.
    </p>

    <div class="space-y-6">
      <section
        class="bg-white rounded-xl shadow-md p-6 border-l-4 border-pastel-500"
      >
        <h2 class="text-2xl font-bold text-pastel-900 mb-3">
          Prazo para solicitação
        </h2>
        <p class="text-pastel-700">
          Você pode solicitar troca ou reembolso em até
          <strong>7 dias corridos</strong>
          após o recebimento, conforme o Código de Defesa do Consumidor.
        </p>
      </section>

      <section
        class="bg-white rounded-xl shadow-md p-6 border-l-4 border-pastel-500"
      >
        <h2 class="text-2xl font-bold text-pastel-900 mb-3">
          Condições do produto
        </h2>
        <ul class="list-disc pl-5 text-pastel-700 space-y-1">
          <li>Embalagem original e sem sinais de violação.</li>
          <li>Produto sem uso e com validade adequada.</li>
          <li>Nota fiscal ou número do pedido informado.</li>
        </ul>
      </section>

      <section
        class="bg-white rounded-xl shadow-md p-6 border-l-4 border-pastel-500"
      >
        <h2 class="text-2xl font-bold text-pastel-900 mb-3">Como solicitar</h2>
        <ol class="list-decimal pl-5 text-pastel-700 space-y-1">
          <li>Acesse seus pedidos e copie o número do pedido.</li>
          <li>Entre em contato pelo email contato@pillsparadise.com.</li>
          <li>Informe motivo, fotos (se houver avaria) e dados do pedido.</li>
        </ol>
      </section>

      <section
        class="bg-white rounded-xl shadow-md p-6 border-l-4 border-pastel-500"
      >
        <h2 class="text-2xl font-bold text-pastel-900 mb-3">Reembolso</h2>
        <p class="text-pastel-700 mb-2">
          Após aprovação, o reembolso é processado pelo mesmo método de
          pagamento.
        </p>
        <ul class="list-disc pl-5 text-pastel-700 space-y-1">
          <li>PIX: até 1 dia útil.</li>
          <li>Cartão de crédito/débito: 5 a 10 dias úteis (operadora).</li>
        </ul>
      </section>

      <section class="bg-pastel-50 rounded-xl p-6 border border-pastel-200">
        <h2 class="text-xl font-bold text-pastel-900 mb-2">
          Itens sem troca por segurança sanitária
        </h2>
        <p class="text-pastel-700">
          Produtos com lacre rompido, medicamentos termolábeis fora de
          conservação adequada e itens de uso pessoal violados não podem ser
          trocados.
        </p>
      </section>
    </div>

    <div class="mt-10 text-center">
      <NuxtLink
        to="/"
        class="inline-block bg-gradient-to-r from-pastel-500 to-pastel-600 hover:from-pastel-600 hover:to-pastel-700 text-white font-bold py-3 px-8 rounded-lg transition"
      >
        Voltar para a Home
      </NuxtLink>
    </div>
  </div>
</template>
