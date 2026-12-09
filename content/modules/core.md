---
title: Nuxtify Core
label: Nuxtify Core
packageName: '@nuxtify/core'
order: 3
icon: mdi-cube-outline
description: The shared foundation behind every Nuxtify module—providing pre-configured Vuetify theming, base UI components, composables, and utilities.
docsUrl: /docs/reference/configuration/core-options
githubUrl: https://github.com/nuxtify-dev/core
playgroundUrl: https://stackblitz.com/github/nuxtify-dev/core?file=playground%2Fapp.vue
publishedAt: 2026-12-09T00:00:00Z
updatedAt: 2026-12-09T00:00:00Z
sitemap:
  lastmod: 2026-12-09T00:00:00Z
seo:
  title: Nuxtify Core (@nuxtify/core) - Nuxt & Vuetify Foundation Module
  description: Pre-configured Vuetify theming, shared UI primitives, form validation rules, and composables powering the Nuxtify module ecosystem.
---

## Quick Install

```bash
npx nuxt module add @nuxtify/core
```

You do not need to install `@nuxtify/core` separately if you already use [`@nuxtify/cms`](/modules/cms) or [`@nuxtify/pages`](/modules/pages)—higher-level modules pull it in automatically.

## What You Get

- **Established Vuetify foundation.** Pre-configured [Vuetify](https://vuetifyjs.com/) integration and [Nuxt Image](https://image.nuxt.com/) (`NuxtifyImg`) setup with centralized theming through `vuetify.config.ts`.
- **Shared app UI primitives.** Ready-to-use components including `AppAnnouncement`, `AppLogo`, `AppDialog`, `AppToast`, `AppCredits`, and `AppError`.
- **Typed configuration & composables.** Centralized brand, navigation, policy, and contact configuration via `app.config.ts`, exposed to components with `useNuxtifyConfig()`.
- **Reusable utilities.** Common client and server helpers such as form validation rules, text formatting, and layout alignment utilities.

## When to Choose Nuxtify Core

Pick `@nuxtify/core` directly when building a custom Nuxt + Vuetify application or your own layout from scratch while still wanting Nuxtify's base UI primitives, config layer, and utilities. Explore the [Theming & Vuetify Guide](/docs/guides/customization/theming-and-vuetify), [Core Composables](/docs/reference/composables/core-composables), and [Core Options Reference](/docs/reference/configuration/core-options).
