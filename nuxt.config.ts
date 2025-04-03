export default defineNuxtConfig({
  extends: ["../nuxtify-cms", "../gizio-shared"],

  // Hosting
  nitro: {
    preset: "cloudflare_pages",
  },

  // Module config
  sanity: {
    projectId: "eiwuswev",
    apiVersion: "2024-01-08",
  },

  // Nuxtify
  nuxtify: {
    navigation: {
      primary: [
        {
          text: "About",
          to: "/about",
        },
        {
          text: "Showcase",
          to: "/showcase",
        },
        {
          text: "Docs",
          to: "/docs",
        },
        {
          text: "Pro",
          to: "/pro",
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
          text: "Unlock Early Access",
          to: "/early-access",
          icon: mdiLockOpenVariant,
        },
      ],
      footerPrimary: [
        {
          title: "Nuxtify",
          links: [
            // {
            //   text: "Wall of Love",
            //   to: "/testimonials",
            // },
            {
              text: "About",
              to: "/about",
            },
            {
              text: "Pro",
              to: "/pro",
            },
            {
              text: "Contact",
              to: "/contact",
            },
            // {
            //   text: "Showcase",
            //   to: "/showcase",
            // },
            // {
            //   text: "Changelog",
            //   to: "/changelog",
            // },
            // {
            //   text: "Star on GitHub",
            //   href: "https://github.com/nuxtify-dev/nuxtify-base",
            //   openInNew: true,
            // },
          ],
        },
        {
          title: "Learn",
          links: [
            {
              text: "Docs",
              to: "/docs",
            },
            // {
            //   text: "Articles",
            //   to: "/articles",
            // },
            // {
            //   text: "Marketing for Devs",
            //   href: "https://quietstartup.com",
            //   openInNew: true,
            // },
          ],
        },
      ],
      footerSecondary: [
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
    url: "https://nuxtify.dev",
    name: "Nuxtify",
    description:
      "Launch your marketing site in minutes with a fully-customizable, deploy anywhere Nuxt starter. Powered by an open source core.",
  },

  // Runtime config
  runtimeConfig: {
    // Config within public will be also exposed to the client
    public: {
      posthog: {
        publicKey: "phc_w6QyYLJ7akAvh0Me7t47ICI0SRVzkYTttAb9QYTUR6I",
      },
    },
  },

  // Route rules
  routeRules: {
    // Redirects
    "/cms": {
      redirect: { to: "/pro", statusCode: 301 },
    },
  },
});
