// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  extends: ["../nuxtify-cms", "../nuxtify-shared"],

  // Hosting
  nitro: {
    preset: "cloudflare_pages",
  },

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
      "Launch your marketing site in minutes with a fully-customizable, deploy anywhere Nuxt starter. Powered by an open source core.",
  },
  robots: {
    disallow: ["/ingest"],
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
