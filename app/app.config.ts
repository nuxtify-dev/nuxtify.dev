export default defineAppConfig({
  nuxtify: {
    // Brand
    brand: {
      name: 'Nuxtify',
      domain: 'nuxtify.dev',
      tagline:
        'The website framework for humans and AI agents.',
      logo: {
        lightUrl: '/img/nuxtify-logo-light.png',
        darkUrl: '/img/nuxtify-logo-dark.png',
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
      message: 'Meet Nuxtify—the website framework for humans and AI agents.',
      buttonText: 'Get Early Access',
      buttonUrl: '/early-access',
      exclude: ['/'],
    },

    // Navigation
    navigation: {
      primary: [
        {
          text: 'Why Nuxtify?',
          to: '/why-nuxtify',
        },
        {
          title: 'Modules',
          links: [
            {
              text: 'Nuxtify CMS',
              description: 'File-based CMS, blog, docs, and SEO foundation',
              to: '/modules/cms',
              icon: 'mdi-file-document-outline',
            },
            {
              text: 'Nuxtify Pages',
              description: 'Marketing site layouts, navigation, and sections',
              to: '/modules/pages',
              icon: 'mdi-page-layout-header-footer',
            },
            {
              text: 'Nuxtify Core',
              description: 'Shared Vuetify theme, UI, and composables',
              to: '/modules/core',
              icon: 'mdi-cube-outline',
            },
            {
              text: 'Nuxtify App',
              description: 'SaaS application module (rewrite in progress)',
              to: '/modules/app',
              icon: 'mdi-application',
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
              description: 'A maintainable marketing site and blog',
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
              description: 'Repeatable, SEO-ready client websites',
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
              description: 'Standout portfolios and repeatable client builds',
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
          text: 'Demo',
          to: '/demo',
        },
        {
          text: 'Docs',
          to: '/docs',
        },
      ],

      secondary: [
        {
          text: 'Star on GitHub',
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
              text: 'Why Nuxtify?',
              to: '/why-nuxtify',
            },
            {
              text: 'About',
              to: '/about',
            },
            {
              text: 'Demo',
              to: '/demo',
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
            {
              text: 'Modules',
              to: '/modules',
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
        { text: 'MIT License', to: 'https://github.com/nuxtify-dev/nuxtify.dev/blob/main/LICENSE' },
        { text: 'llms.txt', to: '/llms.txt' },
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
