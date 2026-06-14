// @ts-check
import { mdcLint } from 'mdclint'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  files: ['**/*.vue', '**/*.ts', '**/*.js', '**/*.mjs', '**/*.cjs'],
  rules: {
    'import/order': 'warn',
    '@stylistic/no-multiple-empty-lines': ['error', { max: 1 }],
    'vue/comma-dangle': ['error', 'always-multiline'],
    '@typescript-eslint/no-explicit-any': 'off',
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
