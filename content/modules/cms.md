---
title: Nuxtify CMS
label: Nuxtify CMS
packageName: '@nuxtify/cms'
order: 1
badge: Flagship
badgeColor: secondary
icon: mdi-file-document-outline
description: The open-source Nuxt CMS built for humans and AI agents—bringing typed content collections, pre-built page blocks, documentation routes, and technical SEO to any Nuxt project.
docsUrl: /docs/reference/configuration/cms-options
githubUrl: https://github.com/nuxtify-dev/cms
playgroundUrl: https://stackblitz.com/github/nuxtify-dev/cms?file=playground%2Fapp.vue
publishedAt: 2026-12-09T00:00:00Z
updatedAt: 2026-12-09T00:00:00Z
sitemap:
  lastmod: 2026-12-09T00:00:00Z
seo:
  title: Nuxtify CMS (@nuxtify/cms) - Open-Source Nuxt CMS for Humans & AI Agents
  description: Author marketing pages, blogs, and documentation in local Markdown with typed CMS collections, pre-built page blocks, and technical SEO out of the box.
---

## Quick Start

The preferred way to start a new `@nuxtify/cms` project is the official [**Nuxtify Starter**](https://github.com/nuxtify-dev/starter) template—pre-wired with content schemas, Vuetify config, `AGENTS.md`, and ready-to-go Cloudflare Workers deployment (while deployable anywhere Nuxt runs):

```bash
npx giget@latest gh:nuxtify-dev/starter my-site
cd my-site
npm install
```

Adding `@nuxtify/cms` to an existing Nuxt 4 project instead? Install the module directly:

```bash
npx nuxt module add @nuxtify/cms
```

Installing `@nuxtify/cms` automatically pulls in [`@nuxtify/pages`](/modules/pages) and [`@nuxtify/core`](/modules/core), along with [Nuxt Content](https://content.nuxt.com/), [Nuxt SEO](https://nuxtseo.com/), [Nuxt Image](https://image.nuxt.com/), and [Vuetify](https://vuetifyjs.com/). You only need to install this single top-level module.

## What You Get

- **Local, typed CMS collections.** Manage pages, articles, topics, contributors, notes, and structured documentation as local Markdown files in Git—so both developers and AI coding agents work within clean constraints instead of creating fragile scaffolding.
- **Pre-built layouts and page blocks.** Compose landing pages with heroes, feature grids, split lists, FAQs, banners, and call-to-action blocks while staying consistent with your Vuetify theme.
- **Technical SEO handled out of the box.** Automatic `sitemap.xml` generation with production draft and scheduled-post exclusion, robots rules, Schema.org JSON-LD, and broken-link checking.
- **Built-in documentation engine.** Turn a `content/docs/` directory into a complete documentation site with category tabs, sidebar navigation, mobile drawer, table of contents, and prev/next navigation.
- **Progressive upgrading.** Disable collections you do not need in `nuxt.config.ts` and override any component, layout, page, or composable by adding a same-named file in your repository.

## When to Choose Nuxtify CMS

Start with `@nuxtify/cms` if you are building a marketing site, blog, portfolio, or documentation site and want local Markdown authoring with SEO baked in. Follow the [Installation Guide](/docs/getting-started/installation), read the [Build with AI Guide](/docs/getting-started/build-with-ai), or explore the [CMS Options Reference](/docs/reference/configuration/cms-options).
