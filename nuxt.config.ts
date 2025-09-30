// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,

  features: {
    inlineStyles: true
  },

  nitro: {
    compatibilityDate: '2025-09-30',
    prerender: {
      crawlLinks: true,
      routes: ['/']
    }
  }
})