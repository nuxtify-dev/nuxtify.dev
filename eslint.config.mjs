// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  rules: {
    "vue/multi-word-component-names": "off",
    "@stylistic/no-multiple-empty-lines": ["error", { max: 1 }],
    "nuxt/nuxt-config-keys-order": "off",
    "vue/valid-v-slot": [
      "error",
      {
        allowModifiers: true,
      },
    ],
    "@typescript-eslint/no-explicit-any": "off",
  },
});
