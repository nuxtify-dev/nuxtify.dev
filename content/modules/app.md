---
title: Nuxtify App
label: Nuxtify App
packageName: '@nuxtify/app'
order: 4
badge: Rewrite in Progress
badgeColor: warning
icon: mdi-application
description: The SaaS and web application module for Nuxtify—currently undergoing a ground-up rewrite from Firebase to Better Auth and Drizzle ORM.
docsUrl: /docs/getting-started/modules
githubUrl: https://github.com/nuxtify-dev/app
publishedAt: 2026-12-09T00:00:00Z
updatedAt: 2026-12-09T00:00:00Z
sitemap:
  lastmod: 2026-12-09T00:00:00Z
seo:
  title: Nuxtify App (@nuxtify/app) - SaaS Application Module (Rewrite in Progress)
  description: Learn about @nuxtify/app, the SaaS module in the Nuxtify ecosystem currently being rewritten from Firebase to Better Auth and Drizzle ORM.
---

::v-alert{type="warning" variant="tonal" class="mb-6"}
**Rewrite in Progress (v0.x Deprecated):** The legacy Firebase-based `@nuxtify/app` v0.x module is deprecated and not recommended for new projects. A new version is in development replacing Firebase with [Better Auth](https://better-auth.com/) and [Drizzle ORM](https://orm.drizzle.team/), powered by [Nuxt Better Auth](https://better-auth.nuxt.dev/).
::

## What Nuxtify App Covers

`@nuxtify/app` extends [`@nuxtify/core`](/modules/core) with the application shell and account plumbing needed for SaaS products and AI tools—sharing the same Vuetify design system and progressive-upgrading model as the marketing stack.

- **Authentication & account flows.** Sign-in, sign-up, and user account management designed to be customized via single-file overrides.
- **Application layouts & navigation.** App-style navigation shells and route middleware separated cleanly from marketing site layouts.
- **Shared design system.** Reuse the same `vuetify.config.ts` theme and [`@nuxtify/core`](/modules/core) primitives across both your marketing site and product app.

## What's Next

While the Better Auth + Drizzle ORM rewrite is underway, active development and documentation focus on the website and content stack ([`@nuxtify/cms`](/modules/cms), [`@nuxtify/pages`](/modules/pages), and [`@nuxtify/core`](/modules/core)).

You can browse the legacy v0.x repository on [GitHub](https://github.com/nuxtify-dev/app) or read [Modules & Architecture](/docs/getting-started/modules) to see how the ecosystem fits together.
