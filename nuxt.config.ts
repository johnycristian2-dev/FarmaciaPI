// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  tailwindcss: {
    config: {
      theme: {
        extend: {
          colors: {
            pastel: {
              50: '#f0f7fb',
              100: '#e0eff7',
              200: '#c1dfef',
              300: '#a2cfe7',
              400: '#83bfdf',
              500: '#64afd7',
              600: '#5199bf',
              700: '#3d83a7',
              800: '#2a6d8f',
              900: '#1e5577',
            },
          },
        },
      },
    },
  },
  runtimeConfig: {
    geminiApiKey: process.env.GEMINI_API_KEY,
  },
})
