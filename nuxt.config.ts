// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: [
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/ui'
  ],
  appConfig: {
    ui: {
      colors: {
        primary: "orange",
        secondary: "blue",
        neutral: "gray"
      }
    }
  },
  vite: {
    optimizeDeps: {
      include: [
        '@tanstack/vue-table',
        '@vue/devtools-core',
        '@vue/devtools-kit',
        'zod',
      ]
    }
  }
})