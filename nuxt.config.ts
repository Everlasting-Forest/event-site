// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    'nuxt-anime'
  ],

  devtools: {
    enabled: true
  },

  // Serve the site from a sub-path (e.g. GitHub Pages: /<repo>/).
  // `BASE_URL` is provided by CI at build time; defaults to "/" for `nuxt dev`.
  app: {
    baseURL: process.env.BASE_URL || '/'
  },

  css: ['~/assets/css/main.css'],

  vue: {
    vapor: true
  },

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
