import { defineVuetifyConfiguration } from "vuetify-nuxt-module/custom-configuration";

export default defineVuetifyConfiguration({
  theme: {
    themes: {
      light: {
        colors: {
          primary: "#020420",
          secondary: "#00DC82",
        },
      },
    },
  },
  defaults: {
    VBtn: { rounded: 0 },
  },
});
