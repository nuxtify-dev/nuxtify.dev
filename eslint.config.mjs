// @ts-check
import { mdcLint } from 'mdclint'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  files: ['**/*.vue', '**/*.ts', '**/*.js', '**/*.mjs', '**/*.cjs'],
  rules: {
    'import/order': 'warn',
    '@stylistic/no-multiple-empty-lines': ['error', { max: 1 }],
    'vue/comma-dangle': ['error', 'always-multiline'],
    'vue/v-bind-style': ['error', 'shorthand', { sameNameShorthand: 'always' }],
    'vue/max-attributes-per-line': ['error', { singleline: 1, multiline: 1 }],
    'vue/valid-v-slot': ['error', {
      allowModifiers: true,
    }],
    'no-empty': ['error', { allowEmptyCatch: false }],
  },
})
  .append(await mdcLint({
    files: ['content/**/*.md'],
    preset: 'mdc',
    config: {
      MD049: { style: 'underscore' },
    },
  }))
  .append({
    files: ['content/**/*.md'],
    rules: {
      'mdclint/md001': 'warn',
    },
  })
