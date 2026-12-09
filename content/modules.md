---
title: Modules
description: Explore the modular ecosystem of Nuxtify. From an open-source Nuxt CMS to layouts and SaaS foundations, build on versioned modules you can override cleanly.
publishedAt: 2025-07-11T14:49:04Z
updatedAt: 2026-12-08T00:00:00Z
sitemap:
  lastmod: 2026-12-08T00:00:00Z
---

Nuxtify is a collection of versioned [Nuxt modules](https://nuxt.com/docs/guide/concepts/modules) built for humans and AI coding agents—giving you a maintainable foundation without locking you into a rigid template.

Once you add a Nuxtify module to a new or existing Nuxt project, every component, layout, composable, and schema is immediately available—no boilerplate copying required. Whenever you outgrow a default, drop a same-named file in your project to override it while everything else stays upgradeable via `npm update`.

**This unlocks a powerful way of working.**

Your repository stays small, readable, and consistent—making it easier for both developers and AI coding agents to iterate without accumulating fragile scaffolding. Learn more about [the philosophy](/why-nuxtify).

## Architecture

Nuxtify is split into two paths: marketing site modules and SaaS modules. Both paths are built on top of the **Nuxtify Core** module.

## Marketing Site Modules

### [**Nuxtify CMS**](https://github.com/nuxtify-dev/cms)

The flagship open-source Nuxt CMS built for humans and AI agents.

- **Local, typed content engine.** Author pages, docs, articles, contributors, and topic hubs in local Markdown with typed collections via [Nuxt Content](https://content.nuxt.com/)—easy for humans and coding agents to edit in Git.
- **Technical SEO handled out of the box.** Draft and scheduled-post exclusion from `sitemap.xml`, robots rules, Schema.org JSON-LD, social share images, and broken-link checks powered by [Nuxt SEO](https://nuxtseo.com/).
- **Modular and extensible.** Compose pages with pre-built layouts and page blocks, overriding individual components whenever you need custom behavior.

### [**Nuxtify Pages**](https://github.com/nuxtify-dev/pages)

Provides single and multi-page website layouts and navigation primitives on a consistent, upgradeable foundation.

- **Flexible layouts.** Easily switch between different page structures and alignments.
- **Page-level components.** Includes an easy-to-customize header and footer.
- **Automatic routing and navigation.** Automatically generates navigation menus based on your content structure powered by Nuxt's powerful [routing system](https://nuxt.com/docs/getting-started/routing).
- **Ready-to-use page components.** Includes page templates and an email subscribe form.

## SaaS Modules

### [**Nuxtify App**](https://github.com/nuxtify-dev/app)

Provides a single page app (SPA) skeleton for building your next SaaS or AI tool.

- **Admin backend** powered by [Firebase](https://firebase.google.com/) and [Vuefire](https://vuefire.vuejs.org/)  
- **Sign in and sign up pages** powered by [Firebase Authentication](https://firebase.google.com/products/auth)  
- **User account page**, app style navigation, and more...

## Shared Modules

### [**Nuxtify Core**](https://github.com/nuxtify-dev/core)

The foundation for all Nuxtify modules. It provides the base UI components, theme configuration, and shared utilities used across the ecosystem.

- **UI Framework.** Pre-configured [Vuetify](https://vuetifyjs.com/) integration with custom themes and defaults.
- **Base Components.** A library of essential UI elements like buttons, cards, and alerts designed for consistency.
- **Global Utilities.** Shared composables and helper functions for common tasks.
