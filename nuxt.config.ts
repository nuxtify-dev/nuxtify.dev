import { redirects } from './redirects.config'
import { getExcludedRoutes } from './sitemap.utils'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/a11y',
    '@nuxt/eslint',
    // '@nuxt/hints',
    '@nuxthub/core',
    '@nuxtify/cms',
  ],

  devtools: { enabled: true },

  site: {
    url: 'https://nuxtify.dev',
    name: 'Nuxtify',
    description:
      'Launch your product in minutes with the fully-customizable, deploy anywhere Nuxt starter kit. Powered by an open source core.',
  },

  routeRules: {
    '/**': { isr: true },
    '/use-cases/**': { isr: true },
    '/articles/**': { isr: true },
    '/topics/**': { isr: true },
    '/contributors/**': { isr: true },
    ...redirects,
  },

  compatibilityDate: '2026-06-14',

  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
      wrangler: {
        name: process.env.NAME,
        observability: { enabled: true },
        preview_urls: false,
        workers_dev: false,
      },
    },
    prerender: {
      routes: [
        '/',
        '/use-cases',
        '/topics',
        '/contributors',
        'robots.txt',
      ],
      crawlLinks: true,
    },
  },

  hub: {
    db: {
      dialect: 'sqlite',
      driver: 'd1',
      connection: { databaseId: process.env.DATABASE_ID },
    },
  },

  vite: {
    optimizeDeps: {
      include: [
        '@unhead/schema-org/vue',
        '@vue/devtools-core',
        '@vue/devtools-kit',
      ],
    },
  },

  a11y: {
    logIssues: false,
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'always-multiline',
        braceStyle: '1tbs',
      },
    },
  },

  nuxtifyCms: {
    content: {
      notes: {
        enabled: false,
      },
    },
  },

  sitemap: {
    zeroRuntime: true,
    exclude: getExcludedRoutes(),
  },
})
