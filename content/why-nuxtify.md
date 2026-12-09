---
title: Why Nuxtify?
description: Generating code is cheap; maintaining it isn't. Learn why humans and AI coding agents build better, more maintainable sites on Nuxtify.
showTitle: false
publishedAt: 2026-12-08T00:00:00Z
updatedAt: 2026-12-09T00:00:00Z
sitemap:
  lastmod: 2026-12-09T00:00:00Z
seo:
  title: Why Nuxtify? The Website Framework for Humans and AI Agents
  description: Why use a website framework in the era of AI coding agents? Local Git files and typed CMS collections for your agent, versioned Nuxt modules you upgrade with npm, and Vuetify's established design system.
---

::PageHero
---
align: left
links:
  - text: Get Started
    to: /docs
    appendIcon: mdi-chevron-right
    size: x-large
  - text: Explore Modules
    to: /modules
    variant: text
    appendIcon: mdi-chevron-right
    size: x-large
---
#title
Generating Code Is Cheap. [Maintaining It Isn't.]{.text-secondary}

#description
AI coding agents can scaffold a site in minutes. The hard part is owning, theming, and upgrading that codebase six months from now. **Nuxtify** is the website framework built on Nuxt and Vuetify for humans and AI agents to work on together.
::

:::PageSection
---
title: Why Can't I Just Use an AI Coding Agent?
description: You can—and AI agents work better on Nuxtify. Pairing your coding agent with a maintainable website framework beats prompting a site from scratch.
---
  ::PageSplitList
  ---
  items:
    - title: 1. AI agents work better with local files and real constraints
      description: |
        Every page, config file, and component override lives locally in Git—Markdown, TypeScript, and Vue. There is no opaque hosted dashboard hiding your content or structure.

        Your coding agent (Claude Code, Antigravity, Codex, or whatever you prefer) reads your repository directly and authors against typed CMS collections and pre-built page blocks instead of creating dozens of fragile boilerplate files. Start with the [Build with AI guide](/docs/getting-started/build-with-ai) or point your agent straight at [`/llms.txt`](/llms.txt).
    - title: 2. Generating code is cheap, maintaining it isn't
      description: |
        Prompting a custom marketing site, blog, and docs engine from scratch leaves you owning every line of layout, routing, table-of-contents, and SEO plumbing across every future release.

        Nuxtify keeps that infrastructure inside versioned, upgradeable Nuxt modules updated with `npm update`—so your repository stays small, readable, and focused on what makes your product unique.
    - title: 3. An established design system, not vibe-coded sameness
      description: |
        Generated sites quickly start to look like every other template, and visual consistency drifts every time a new page gets added.

        Nuxtify builds on [Vuetify](https://vuetifyjs.com/), giving you accessible, battle-tested UI primitives and centralized theming in `vuetify.config.ts`. Change colors, typography, or component defaults once and every page—human-written or agent-authored—stays cohesive.
    - title: 4. Invisible production details stay right
      description: |
        The details that quietly break in hand-rolled sites are solved once and maintained across releases: keeping draft and scheduled posts out of `sitemap.xml` and production queries, emitting structured Schema.org data, responsive mobile navigation, and image optimization.
  ---
  ::
:::

::::PageSection
---
title: How Progressive Upgrading Works
description: Nuxtify works like CSS cascading—rely on maintained defaults where they help, and override individual files where you need something custom.
---
  :::PageGrid
    ::PageCard
    ---
    title: Start With Maintained Defaults
    description: "Install [`@nuxtify/cms`](/modules/cms) as a standard Nuxt module. Layouts, navigation, content collections, docs, and technical SEO work immediately without copying dozens of template files into your repo."
    link:
      prependIcon: mdi-layers-outline
    ---
    ::

    ::PageCard
    ---
    title: Override One File at a Time
    description: Outgrow the default header, footer, article card, or composable? Add a same-named file in your project and Nuxt cleanly uses your version—without ejecting the rest of the module.
    link:
      prependIcon: mdi-file-replace-outline
    ---
    ::

    ::PageCard
    ---
    title: Keep Upgrading Without Rewrites
    description: Everything you haven't overridden keeps receiving bug fixes, accessibility improvements, and new features through a normal `npm update`.
    link:
      prependIcon: mdi-package-up
    ---
    ::
  :::
::::

:::PageSection
---
title: How Nuxtify Compares
description: A modular Nuxt foundation built to outlast throwaway code and locked-in site builders.
---
  ::PageSplitList
  ---
  items:
    - title: vs. Prompting a site from scratch
      description: |
        Generating 40 components and custom Markdown/SEO plumbing is fast once and expensive forever. On Nuxtify, your coding agent spends its tokens and context on your copy, pages, and custom features—not re-implementing sitemaps, mobile drawers, and FAQ schemas.
    - title: vs. Cloned templates
      description: |
        Cloned templates freeze the day you copy them. Nuxtify is a stack of versioned [Nuxt modules](/modules), so upstream improvements flow in via `npm update` while your local overrides stay isolated.
    - title: vs. Hosted CMS and no-code builders
      description: |
        Hosted builders trap content behind web dashboards, recurring seat fees, and rigid plugin ecosystems—and make it awkward for coding agents to work alongside your app. Nuxtify keeps everything in Git, runs on standard Nuxt, and deploys anywhere you choose.
  ---
  ::
:::

::PageCta
---
title: Build on a Foundation That Grows with You
description: Add @nuxtify/cms to a new or existing Nuxt project and keep your codebase lean from day one.
variant: tonal
links:
  - text: Get Started
    to: /docs
    appendIcon: mdi-arrow-right
    size: large
  - text: Explore Modules
    to: /modules
    variant: text
    appendIcon: mdi-chevron-right
    size: large
---
::
