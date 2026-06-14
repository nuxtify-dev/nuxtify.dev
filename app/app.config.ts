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
      exclude: ['/', '/early-access', '/founding-creators', '/founding-creators-thanks'],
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
      appendText: 'For web developers around the world. Powered by Nuxtify.',
      showPoweredBy: false,
    },
  },
})
