export default defineAppConfig({
  // Brand
  brand: {
    name: "Nuxtify",
    domain: "nuxtify.dev",
    tagline:
      "Launch your marketing website in minutes with a fully-customizable, deploy anywhere Nuxt boilerplate.",
    logo: {
      image: {
        lightUrl: "", // Recommended 5:1 aspect ratio (e.g. 400 x 80 px)
        darkUrl: "", // Recommended 5:1 aspect ratio (e.g. 400 x 80 px)
      },
    },
  },

  // Email
  email: {
    general: "hello@nuxtify.dev",
    support: "support@nuxtify.dev",
  },

  // Footer
  footer: {
    copyright: "Nuxtify",
    credits: {
      creator: {
        name: "David Stack",
        domain: "davidstack.io",
      },
      text: "Mindfully crafted with ❤️ by",
      message: "For Vue & Nuxt developers around the world.",
      showPoweredBy: true,
    },
  },
});
