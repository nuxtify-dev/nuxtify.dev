// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  extends: ["../nuxtify-cms", "../nuxtify-shared"],

  // Module config
  sanity: {
    projectId: "eiwuswev",
    apiVersion: "2024-01-08",
  },

  // SEO
  site: {
    url: "https://nuxtify.dev",
    name: "Nuxtify",
    description:
      "Launch your marketing website in minutes with a fully-customizable, deploy anywhere Nuxt boilerplate.",
  },

  // Runtime config
  runtimeConfig: {
    // Config within public will be also exposed to the client
    public: {
      posthog: {
        publicKey: "phc_V2taBQ2jeALMb5WklPKO9aiN0tV1zs56dKc4tdAaUzH",
      },
    },
  },
});
