<template>
  <div class="min-h-screen bg-pastel-50 flex flex-col">
    <Navbar />
    <main class="flex-1">
      <slot />
    </main>
    <Footer />
    <ChatSuporte />
  </div>
</template>
