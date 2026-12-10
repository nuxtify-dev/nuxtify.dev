import { redirects } from './redirects.config'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/a11y',
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxthub/core',
    '@nuxtify/cms',
    'nuxt-ai-ready',
  ],

  devtools: { enabled: true },

  site: {
    url: 'https://nuxtify.dev',
    name: 'Nuxtify',
    description:
      'The website framework for humans and AI agents. Built on Nuxt and Vuetify with typed CMS collections, pre-built layouts and page blocks, technical SEO, and an established design system.',
  },

  routeRules: {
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
      crawlLinks: true,
      routes: [
        '/',
        '/robots.txt',
      ],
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

  hints: {
    features: {
      htmlValidate: {
        options: {
          rules: {
            'element-permitted-content': 'off',
          },
        },
      },
    },
  },

  nuxtifyCms: {
    content: {
      articles: {
        enabled: false,
      },
      topics: {
        enabled: false,
      },
    },
  },

  sitemap: {
    zeroRuntime: true,
  },
})
