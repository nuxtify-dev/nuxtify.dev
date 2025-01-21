export default defineAppConfig({
  // Brand
  brand: {
    name: "Nuxtify",
    domain: "nuxtify.dev",
    tagline:
      "Launch your marketing site in minutes with a fully-customizable, deploy anywhere Nuxt starter.",
    logo: {
      image: {
        lightUrl: "/img/nuxtify-wordmark-light.png", // Recommended 5:1 aspect ratio (e.g. 400 x 80 px)
        darkUrl: "/img/nuxtify-wordmark-dark.png", // Recommended 5:1 aspect ratio (e.g. 400 x 80 px)
      },
    },
  },

  // Email
  email: {
    general: "hello@nuxtify.dev",
    support: "support@nuxtify.dev",
  },

  // Announcement
  announcement: {
    show: false,
    message: "Launch your marketing site in minutes with Nuxtify!",
    buttonText: "Try For Free",
    buttonUrl: "/docs",
  },

  // Footer
  footer: {
    copyright: "Nuxtify",
    credits: {
      creator: {
        name: "David Stack",
        domain: "davidstack.io",
      },
      prependText: "Mindfully crafted with ❤️ by",
      appendText: "For developers around the world. Powered by Nuxtify.",
      showPoweredBy: false,
    },
  },

  // Custom Plugins
  compression: {
    enabled: false,
  },
});
