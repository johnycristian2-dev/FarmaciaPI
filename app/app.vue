<template>
  <div class="app-root">
    <NuxtLayout>
      <NuxtPage :transition="pageTransition" />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const pageTransition = {
  name: 'page-fade',
  mode: 'out-in' as const,
}

useHead({
  titleTemplate: (titleChunk) =>
    titleChunk ? `${titleChunk} | Pills Paradise` : 'Pills Paradise',
  link: [
    {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com',
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossorigin: 'anonymous',
    },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700&display=swap',
    },
  ],
})
</script>

<style>
:root {
  --bg-canvas: #eef4f8;
  --bg-soft: #e4edf3;
  --surface: #ffffff;
  --surface-strong: #f5f8fb;
  --ink: #102a43;
  --ink-soft: #4a647a;
  --accent: #0f766e;
  --accent-strong: #0b4f4a;
  --ring: rgba(15, 118, 110, 0.2);
  --ui-card-radius: 1rem;
  --ui-card-border: rgba(16, 42, 67, 0.1);
  --ui-card-shadow: 0 18px 45px -32px rgba(16, 42, 67, 0.22);
  --ui-focus: #0f766e;
  --ui-focus-ring: rgba(15, 118, 110, 0.16);
}

* {
  @apply antialiased;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
  color: var(--ink);
  font-family: 'Manrope', sans-serif;
  background:
    radial-gradient(
      1200px 600px at 10% -10%,
      rgba(184, 215, 233, 0.44),
      transparent 50%
    ),
    radial-gradient(
      1000px 500px at 95% 5%,
      rgba(198, 228, 220, 0.5),
      transparent 48%
    ),
    linear-gradient(180deg, #f8fbff 0%, var(--bg-canvas) 65%, #e8f1f6 100%);
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: 'Sora', sans-serif;
  letter-spacing: -0.02em;
}

.app-root {
  min-height: 100vh;
}

::selection {
  background: rgba(15, 118, 110, 0.16);
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-track {
  background: rgba(16, 42, 67, 0.05);
}

::-webkit-scrollbar-thumb {
  background: rgba(16, 42, 67, 0.2);
  border-radius: 999px;
}

.surface-panel {
  background: color-mix(in srgb, var(--surface) 92%, #e6eef5 8%);
  border: 1px solid rgba(16, 42, 67, 0.08);
  box-shadow: 0 20px 50px -28px rgba(16, 42, 67, 0.22);
}

/* WCAG calibration for common secondary text tones in page content */
main .text-slate-500 {
  color: #4b6378 !important;
}

main .text-slate-400 {
  color: #5f778d !important;
}

/* Consistent card surfaces across internal pages */
main :is(.bg-white.rounded-xl, .bg-white.rounded-2xl, .bg-white.rounded-3xl) {
  border: 1px solid var(--ui-card-border);
  box-shadow: var(--ui-card-shadow);
}

main :is(.rounded-xl, .rounded-2xl, .rounded-3xl) {
  border-radius: var(--ui-card-radius);
}

/* Unified field focus behavior for better UX and accessibility */
main :is(input, select, textarea) {
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

main :is(input, select, textarea):focus {
  border-color: var(--ui-focus) !important;
  box-shadow: 0 0 0 4px var(--ui-focus-ring) !important;
}

/* Unified action feedback (buttons/links) across internal pages */
main :is(button, a) {
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

main button:hover:not(:disabled) {
  transform: translateY(-1px);
}

main :is(button, a):focus-visible {
  outline: 2px solid var(--ui-focus);
  outline-offset: 2px;
}

.reveal-up {
  animation: revealUp 0.72s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes revealUp {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition:
    opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (prefers-reduced-motion: reduce) {
  .reveal-up,
  .page-fade-enter-active,
  .page-fade-leave-active {
    animation: none !important;
    transition: none !important;
  }

  main :is(button, a, input, select, textarea) {
    transition: none !important;
  }

  main button:hover:not(:disabled) {
    transform: none !important;
  }
}
</style>
