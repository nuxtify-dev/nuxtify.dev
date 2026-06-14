export default defineNuxtConfig({
  content: {
    renderer: {
      anchorLinks: false,
    },
  },

  linkChecker: {
    skipInspections: [
      'link-text',
    ],
  },

  ogImage: {
    enabled: false,
  },
})
