---
title: Nuxtify Pages
label: Nuxtify Pages
packageName: '@nuxtify/pages'
order: 2
icon: mdi-page-layout-header-footer
description: Pre-packaged single- and multi-page website layouts, responsive navigation, footers, and newsletter forms built on Nuxt and Vuetify.
docsUrl: /docs/reference/configuration/pages-options
githubUrl: https://github.com/nuxtify-dev/pages
playgroundUrl: https://stackblitz.com/github/nuxtify-dev/pages?file=playground%2Fpages%2Findex.vue
publishedAt: 2026-12-09T00:00:00Z
updatedAt: 2026-12-09T00:00:00Z
sitemap:
  lastmod: 2026-12-09T00:00:00Z
seo:
  title: Nuxtify Pages (@nuxtify/pages) - Website Layouts & Navigation for Nuxt
  description: Responsive Nuxt and Vuetify website layouts, headers, mobile navigation drawers, footers, and provider-agnostic email subscribe forms.
---

## Quick Install

```bash
npx nuxt module add @nuxtify/pages
```

Installing `@nuxtify/pages` automatically includes [`@nuxtify/core`](/modules/core). If you also want local Markdown content collections, documentation routes, and pre-configured SEO, install [`@nuxtify/cms`](/modules/cms) instead—it includes everything in `@nuxtify/pages`.

## What You Get

- **Default website layout.** A ready-to-use `DefaultLayout` that wires up header, main content container, navigation drawer, and footer structure without boilerplate layout files in your repo.
- **Configurable header and footer.** Manage primary navigation, dropdown menus, action links, and multi-column footers centrally in `app.config.ts`, complete with a responsive mobile drawer.
- **Email subscribe form.** A provider-agnostic `EmailSubscribeForm` component and form submission helper so you can connect any newsletter or CRM backend.
- **Dynamic slug routing.** Support for clean route handling and easy single-file overrides whenever a page or layout element needs custom behavior.

## When to Choose Nuxtify Pages

Pick `@nuxtify/pages` if you want Nuxtify's layout, navigation, footer, and newsletter form primitives, but prefer authoring every page directly as `.vue` components without Nuxt Content. See the [Layouts & Navigation Guide](/docs/guides/customization/layouts-and-navigation) or the [Pages Options Reference](/docs/reference/configuration/pages-options) for details.
