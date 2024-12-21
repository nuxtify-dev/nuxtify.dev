import { defineVuetifyConfiguration } from "vuetify-nuxt-module/custom-configuration";

export default defineVuetifyConfiguration({
  theme: {
    themes: {
      light: {
        colors: {
          primary: "#000000",
          secondary: "#FF6723",
        },
      },
    },
  },
  defaults: {
    VBtn: { rounded: 0 },
  },
});
