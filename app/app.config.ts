export default defineAppConfig({
  nuxtify: {
    // Brand
    brand: {
      name: 'Nuxtify',
      domain: 'nuxtify.dev',
      tagline:
        'Launch your product in minutes with the fully-customizable, deploy anywhere Nuxt starter kit.',
      logo: {
        lightUrl: '/img/nuxtify-logo-light.png', // Recommended 5:1 aspect ratio (e.g. 400 x 80 px)
        darkUrl: '/img/nuxtify-logo-dark.png', // Recommended 5:1 aspect ratio (e.g. 400 x 80 px)
        width: 200,
        mobileWidth: 150,
        height: 40,
        mobileHeight: 28,
      },
    },

    // Announcement
    announcement: {
      show: false,
      chipText: '',
      message: 'Launch your product in minutes with Nuxtify!',
      buttonText: 'Get Early Access',
      buttonUrl: '/early-access',
      exclude: ['/'],
    },

    // Navigation
    navigation: {
      primary: [
        {
          title: 'Modules',
          links: [
            {
              text: 'Nuxtify CMS',
              description: 'File-based CMS, blog, and SEO foundation',
              to: '/modules#nuxtify-cms',
              icon: 'mdi-file-document-outline',
            },
            {
              text: 'Nuxtify Pages',
              description: 'Marketing site layouts, navigation, and sections',
              to: '/modules#nuxtify-pages',
              icon: 'mdi-page-layout-header-footer',
            },
            {
              text: 'Nuxtify App',
              description: 'SaaS and SPA starter with Firebase auth',
              to: '/modules#nuxtify-app',
              icon: 'mdi-application',
            },
            {
              text: 'Nuxtify Core',
              description: 'Shared Vuetify theme, UI, and composables',
              to: '/modules#nuxtify-core',
              icon: 'mdi-cube-outline',
            },
            {
              text: 'All Modules',
              description: 'Explore the full modular architecture',
              to: '/modules',
              icon: 'mdi-view-grid-outline',
            },
          ],
        },
        {
          title: 'Use Cases',
          links: [
            {
              text: 'Indie Hackers',
              description: 'Launch your product marketing site in an afternoon',
              to: '/use-cases/indie-hackers',
              icon: 'mdi-rocket-launch-outline',
            },
            {
              text: 'SaaS',
              description: 'High-converting product sites, blogs, and docs',
              to: '/use-cases/saas',
              icon: 'mdi-cloud-outline',
            },
            {
              text: 'Agencies',
              description: 'Repeatable, SEO-ready client websites on Nuxt',
              to: '/use-cases/agencies',
              icon: 'mdi-domain',
            },
            {
              text: 'Creators',
              description: 'Own your personal site, blog, and audience hub',
              to: '/use-cases/creators',
              icon: 'mdi-lightbulb-outline',
            },
            {
              text: 'Freelancers',
              description: 'Standout portfolios and faster Nuxt client builds',
              to: '/use-cases/freelancers',
              icon: 'mdi-briefcase-outline',
            },
            {
              text: 'All Use Cases',
              description: 'Startups, marketing teams, newsletters & more',
              to: '/use-cases',
              icon: 'mdi-compass-outline',
            },
          ],
        },
        // {
        //   text: "Features",
        //   to: "/features",
        // },
        {
          text: 'Showcase',
          to: '/showcase',
        },
        {
          text: 'Docs',
          to: '/docs',
        },
      ],

      secondary: [
        {
          text: 'View on GitHub',
          href: 'https://github.com/nuxtify-dev/cms',
          icon: 'mdi-github',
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
          title: 'Maintainer',
          links: [
            {
              text: 'David Stack',
              to: '/contributors/david-stack',
            },
            {
              text: 'Contact',
              to: '/contact',
            },
          ],
        },
      ],
      altSecondary: [
        // { text: 'Privacy', to: '/privacy' },
        // { text: 'Terms', to: '/terms' },
        // { text: 'Accessibility', to: '/accessibility' },
      ],
    },

    // Email
    email: {
      general: 'hello@nuxtify.dev',
      support: 'support@nuxtify.dev',
    },

    // Credits
    credits: {
      creator: {
        name: 'David Stack',
        domain: 'davidstack.io',
      },
      prependText: '© Nuxtify. Mindfully crafted with ❤️ by',
      appendText: 'Released under the MIT License for developers around the world.',
      showPoweredBy: false,
    },
  },
})
