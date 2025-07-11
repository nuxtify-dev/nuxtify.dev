import { siGithub } from 'simple-icons'

const mdiGithub = siGithub.path

export default defineNuxtConfig({
  extends: ['../nuxtify-cms-layer'],
  eslint: {
    config: {
      stylistic: true,
    },
  },

  // Hosting
  compatibilityDate: '2025-07-06',
  nitro: {
    preset: 'cloudflare_pages',
  },

  // Modules
  modules: ['nuxt-posthog', '@nuxt/eslint'],

  // Module config
  sanity: {
    projectId: 'eiwuswev',
    apiVersion: '2024-01-08',
  },
  posthog: {
    publicKey: 'phc_w6QyYLJ7akAvh0Me7t47ICI0SRVzkYTttAb9QYTUR6I',
    host: 'https://us.i.posthog.com',
    disabled: import.meta.env.NODE_ENV === 'development',
    clientOptions: {
      person_profiles: 'always',
      session_recording: {
        maskAllInputs: false,
        maskInputOptions: {
          password: true,
        },
      },
    },
  },

  // Nuxtify
  nuxtifyPages: {
    // Brand
    brand: {
      name: 'Nuxtify',
      domain: 'nuxtify.dev',
      tagline:
        'Launch your marketing site in minutes with a fully-customizable, deploy anywhere Nuxt starter.',
      logo: {
        lightUrl: '/img/nuxtify-logo-light.png', // Recommended 5:1 aspect ratio (e.g. 400 x 80 px)
        darkUrl: '/img/nuxtify-logo-dark.png', // Recommended 5:1 aspect ratio (e.g. 400 x 80 px)
      },
    },

    // Email
    email: {
      general: 'hello@nuxtify.dev',
      support: 'support@nuxtify.dev',
    },

    // Announcement
    announcement: {
      show: false,
      message: 'Launch your marketing site in minutes with Nuxtify!',
      buttonText: 'Try For Free',
      buttonUrl: '/early-access',
    },

    // Credits
    credits: {
      creator: {
        name: 'David Stack',
        domain: 'davidstack.io',
      },
      prependText: '© Nuxtify. Mindfully crafted with ❤️ by',
      appendText: 'For web developers around the world. Powered by Nuxtify.',
      showPoweredBy: false,
    },

    // Navigation
    navigation: {
      primary: [
        {
          text: 'About',
          to: '/about',
        },
        {
          text: 'Modules',
          to: '/modules',
        },
        {
          text: 'Showcase',
          to: '/showcase',
        },
        {
          text: 'Docs',
          to: '/docs',
        },
        {
          text: 'Pro',
          to: '/pro',
        },
        // {
        //   text: "Wall of Love",
        //   to: "/testimonials",
        // },
        // {
        //   text: "Features",
        //   to: "/features",
        // },
      ],
      secondary: [
        {
          text: 'View on GitHub',
          href: 'https://github.com/nuxtify-dev/pages',
          icon: mdiGithub,
          openInNew: true,
        },
      ],
      // Footer
      altPrimary: [
        {
          title: 'Nuxtify',
          links: [
            // {
            //   text: "Wall of Love",
            //   to: "/testimonials",
            // },
            {
              text: 'Modules',
              to: '/modules',
            },
            {
              text: 'Showcase',
              to: '/showcase',
            },
            {
              text: 'Pro',
              to: '/pro',
            },
            // {
            //   text: "Changelog",
            //   to: "/changelog",
            // },
          ],
        },
        {
          title: 'Learn',
          links: [
            {
              text: 'Docs',
              to: '/docs',
            },
            // {
            //   text: "Articles",
            //   to: "/articles",
            // },
            {
              text: 'Marketing for Devs',
              href: 'https://quietstartup.com',
              openInNew: true,
            },
          ],
        },
        {
          title: 'Me',
          links: [
            {
              text: 'About',
              to: '/about',
            },
            {
              text: 'Contact',
              to: '/contact',
            },
          ],
        },
      ],
      altSecondary: [
        // {
        //   text: "Privacy",
        //   to: "/privacy",
        // },
        // {
        //   text: "Terms",
        //   to: "/terms",
        // },
        // {
        //   text: "Accessibility",
        //   to: "/accessibility",
        // },
      ],
    },
  },

  // SEO
  site: {
    url: 'https://nuxtify.dev',
    name: 'Nuxtify',
    description:
      'Launch your marketing site in minutes with a fully-customizable, deploy anywhere Nuxt starter. Powered by an open source core.',
  },

  // Route rules
  routeRules: {
    // Redirects
    '/cms': {
      redirect: { to: '/pro', statusCode: 301 },
    },
    '/early-access': {
      redirect: { to: '/pro', statusCode: 301 },
    },
  },
})
