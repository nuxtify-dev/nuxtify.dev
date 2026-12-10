---
title: Live One-Page Demo
description: A complete, responsive landing page powered by a single Markdown file in Nuxtify—zero custom HTML, CSS, or layout code.
showTitle: false
publishedAt: 2026-12-09T00:00:00Z
updatedAt: 2026-12-09T00:00:00Z
sitemap:
  lastmod: 2026-12-09T00:00:00Z
seo:
  title: Live Markdown Demo
  description: See a complete Nuxtify landing page authored from one plain Markdown file—complete with hero, feature cards, FAQ, CTA, mobile optimization, and SEO.
---

::PageHero
---
align: left
links:
  - text: View This File on GitHub
    href: https://github.com/nuxtify-dev/nuxtify.dev/blob/main/content/demo.md
    target: _blank
    rel: noopener noreferrer
    prependIcon: mdi-github
    size: x-large
  - text: Open the Slide Deck
    to: /demo/vibe
    variant: text
    appendIcon: mdi-presentation-play
    size: x-large
    color: primary
---
#title
One Markdown File = [A Whole Landing Page.]{.text-secondary}

#description
Every section on this page—hero, callout banner, feature grid, FAQ, mobile layout, and SEO metadata—comes from a single human-readable file: `content/demo.md`. Zero custom HTML, CSS, or layout code required.
::

::PageBanner
"If you can write a doc, you can update your website without burning a single AI token."
– Ancient Software Proverb
::

::::PageSection
---
title: Built-In Page Blocks, Zero Plumbing
description: You and your coding agent compose pages from maintained blocks instead of creating fragile layout code from scratch.
---
  :::PageGrid
    ::PageCard
    ---
    title: Plain Text Content
    description: Fix a headline, swap a link, or add a card directly in Markdown. No hunting through 40 generated components.
    link:
      prependIcon: mdi-file-document-edit-outline
    ---
    ::

    ::PageCard
    ---
    title: Mobile Optimized
    description: Responsive grids, touch-friendly navigation, and accessible Vuetify primitives work cleanly on every screen size.
    link:
      prependIcon: mdi-cellphone
    ---
    ::

    ::PageCard
    ---
    title:  SEO Included
    description: Meta tags, Schema.org structured data, and automatic sitemap generation stay wired up behind the scenes.
    link:
      prependIcon: mdi-magnify
    ---
    ::
  :::
::::

:::PageSection
---
title: Quick Questions
---
  ::PageFaq
  ---
  questions:
    - question: Is there really no custom Vue or CSS code behind this page?
      answer: |
        Really. This route is served automatically by `@nuxtify/cms` from a single file: [`content/demo.md`](https://github.com/nuxtify-dev/nuxtify.dev/blob/main/content/demo.md). The header, footer, spacing, typography, and mobile drawer all come from the framework.

    - question: How does theming work across pages?
      answer: |
        Colors and component defaults live in one short file: [`vuetify.config.ts`](https://github.com/nuxtify-dev/nuxtify.dev/blob/main/vuetify.config.ts). Change the primary or secondary color once and every page—human-written or AI-authored—updates together.

    - question: What happens when I need something custom?
      answer: |
        Nuxtify uses progressive upgrading. Drop a single same-named Vue component into your project to override just the piece you want, while everything else stays upgradeable via `npm update`.
  ---
  ::
:::

::PageCta
---
title: Ready to Try Nuxtify?
description: Start with the official Nuxtify Starter template, copy the one-prompt quickstart from the docs, or walk through the interactive slide deck.
variant: tonal
links:
  - text: Build with AI Guide
    to: /docs/getting-started/build-with-ai
    appendIcon: mdi-arrow-right
    size: large
  - text: View Slide Deck
    to: /demo/vibe
    variant: text
    appendIcon: mdi-chevron-right
    size: large
---
::
