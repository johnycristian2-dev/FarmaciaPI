<template>
  <div class="layout-shell min-h-screen flex flex-col">
    <div class="layout-glow layout-glow-left"></div>
    <div class="layout-glow layout-glow-right"></div>
    <Navbar />
    <main class="relative z-10 flex-1 reveal-up">
      <slot />
    </main>
    <Footer />
    <ChatSuporte />
  </div>
</template>

<style scoped>
.layout-shell {
  position: relative;
  isolation: isolate;
  overflow-x: clip;
}

.layout-glow {
  position: fixed;
  pointer-events: none;
  z-index: 0;
  width: clamp(16rem, 30vw, 28rem);
  height: clamp(16rem, 30vw, 28rem);
  border-radius: 999px;
  filter: blur(60px);
  opacity: 0.3;
}

.layout-glow-left {
  top: 6rem;
  left: -8rem;
  background: rgba(89, 157, 125, 0.3);
}

.layout-glow-right {
  top: 20rem;
  right: -9rem;
  background: rgba(148, 190, 157, 0.32);
}
</style>
