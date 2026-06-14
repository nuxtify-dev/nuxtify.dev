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
    '/articles/**': { isr: true },
    '/topics/**': { isr: true },
    '/contributors/**': { isr: true },
    ...redirects,
  },

  compatibilityDate: '2026-06-14',

  // nitro: {
  //   cloudflare: {
  //     pages: {
  //       routes: {
  //         exclude: [
  //           '/articles/*',
  //           '/topics/*',
  //           '/contributors/*',
  //         ],
  //       },
  //     },
  //   },
  //   prerender: {
  //     routes: [
  //       '/',
  //       '/topics',
  //       '/contributors',
  //       'robots.txt',
  //     ],
  //     crawlLinks: true,
  //   },
  // },

  hub: {
    db: {
      dialect: 'sqlite',
      driver: 'd1',
      connection: { databaseId: '' },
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

  sitemap: {
    zeroRuntime: true,
    exclude: getExcludedRoutes(),
  },
})
