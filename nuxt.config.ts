// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  
  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.css',
  ],

  build: {
    transpile: ['vuetify'],
  },

  modules: [],

  vite: {
    define: {
      'process.env.DEBUG': false,
    },
  },

  app: {
    head: {
      title: 'Sorteos QR - Participa y Gana',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Plataforma de sorteos digitales con boletos QR. Participa fácilmente y gana increíbles premios.' 
        },
      ],
    },
  },

  compatibilityDate: '2024-12-17',
})
