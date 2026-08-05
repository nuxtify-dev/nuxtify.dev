---
title: Modules
description: Explore the modular ecosystem of Nuxtify. From simple sites to SaaS apps, Nuxtify helps you build and scale faster.
publishedAt: 2025-07-11T14:49:04Z
updatedAt: 2026-06-14T00:00:00Z
sitemap:
  lastmod: 2026-06-14T00:00:00Z
---

Nuxtify is a collection of [Nuxt modules](https://nuxt.com/docs/guide/concepts/modules) that help you stay organized, maintain focus, and _ship reliably fast_.

Once you add a Nuxtify module to a new or existing Nuxt project, you can use any of the components, composables, and other features instantly – no imports necessary. You can override these defaults with your own version at any time.

**This unlocks a powerful way of working.**

Nuxtify helps you build faster, iterate smarter, and maintain consistency – without sacrificing control or creativity.

## Architecture

Nuxtify is broken into two paths: marketing site modules and SaaS modules. Both paths are built on top of the **Nuxtify Core** module.

## Marketing Site Modules

### [**Nuxtify CMS**](https://github.com/nuxtify-dev/cms)

Provides a powerful, file-based content management system for your site.

- **Blogging engine.** Publish articles, manage contributors, and create topic hubs to maximize your content-driven SEO strategy. Manage content using Markdown, JSON, or YAML using [Nuxt Content](https://content.nuxt.com/).
- **Pre-configured for speed and SEO.** Get a blazing-fast, advanced technical SEO foundation out of the box. Robots, sitemaps, schema.org, social share images, broken links, and more powered by [Nuxt SEO](https://nuxtseo.com/)
- **Modular and extensible.** Use the pre-built page blocks and sections, granularly overriding them when you need something more custom.

### [**Nuxtify Pages**](https://github.com/nuxtify-dev/pages)

Provides single and multi-page website building blocks so you can _ship reliably fast_.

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
