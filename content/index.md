---
title: "Nuxtify: The Website Framework for Humans and AI Agents"
description: Build on a maintainable Nuxt and Vuetify foundation. Fully loaded with typed CMS collections, pre-built layouts and page blocks, technical SEO, and Vuetify's established design system.
showTitle: false
publishedAt: 2025-01-09T04:25:46Z
updatedAt: 2026-12-08T00:00:00Z
sitemap:
  lastmod: 2026-12-08T00:00:00Z
---

::PageHero
---
align: left
links:
  - text: Get Started
    to: /docs
    appendIcon: mdi-chevron-right
    size: x-large
  - text: Why Nuxtify?
    to: /why-nuxtify
    variant: text
    appendIcon: mdi-chevron-right
    size: x-large
---
#title
The Website Framework for [Humans and AI Agents]{.text-secondary}

#description
**Nuxtify** gives you and your coding agent a _maintainable_ website foundation built on Nuxt and Vuetify. Fully loaded with typed CMS collections, pre-built layouts and page blocks, technical SEO, and an established design system you control.
::

::PageBanner
"Just start with one page, with a single focus. Write it and publish it, and then iterate on that." – Justin Jackson
::

::::PageSection
---
title: Generating Code Is Cheap. Maintaining It Isn't.
description: AI coding agents can scaffold a site in minutes. Nuxtify gives you—and your agent—a reliable foundation worth maintaining.
---
  :::PageGrid
    ::PageCard
    ---
    title: AI Agents Work Better on Nuxtify
    description: All content, config, and component overrides live locally in Git. Your coding agent authors against typed CMS collections and pre-built page blocks instead of creating dozens of boilerplate files.
    link:
      prependIcon: mdi-file-code-outline
    ---
    ::

    ::PageCard
    ---
    title: Versioned, Upgradeable Modules
    description: Layout, content, and technical SEO plumbing stay inside standard Nuxt modules updated via `npm update`. Your repo stays small and focused on what is unique to your site.
    link:
      prependIcon: mdi-package-up
    ---
    ::

    ::PageCard
    ---
    title: Established Design System
    description: Powered by Vuetify with centralized global theming and cascading single-file overrides—so your site looks cohesive and stays accessible instead of looking like every other vibe-coded template.
    link:
      prependIcon: mdi-palette-outline
    ---
    ::
  :::
::::

::PageCta
---
title: Build on a Foundation That Grows with You
description: Start with clean defaults, override only what you outgrow, and keep everything upgradeable.
variant: tonal
links:
  - text: Get Started
    to: /docs
    appendIcon: mdi-arrow-right
    size: large
  - text: Why Nuxtify?
    to: /why-nuxtify
    variant: text
    appendIcon: mdi-chevron-right
    size: large
---
::

:::PageSection
---
title: Frequently Asked Questions
---
  ::PageFaq
  ---
  questions:
    - question: Why can't I just use an AI coding agent?
      answer: |
        You can—and **AI agents actually work better on Nuxtify**.

        1. **Clean local constraints:** All content, configuration, and overrides live locally in Git (Markdown, TypeScript, Vue). Your coding agent works against typed CMS collections and pre-built page blocks instead of creating dozens of fragile boilerplate files.
        2. **Generating code is cheap, maintaining it isn't:** Keeping layout, content, and SEO plumbing inside versioned Nuxt modules means you get fixes and improvements via `npm update` instead of maintaining generated scaffolding forever.
        3. **An established design system, not vibe-coded sameness:** Vuetify gives you accessible components and single-file global theming in `vuetify.config.ts`, so your site stays cohesive as you and your agent iterate.
        4. **Invisible production details stay right:** Draft and scheduled-post exclusion from `sitemap.xml`, Schema.org JSON-LD, mobile navigation, and image optimization are solved once and maintained across releases.

        Read the [full philosophy](/why-nuxtify).

    - question: Isn't this just another Nuxt template?
      answer: |
        No. Cloned templates go stale the day you copy them, leaving you to own every layout file, SEO helper, and upgrade yourself.

        Nuxtify is installed as standard, versioned [Nuxt modules](/modules). You get pre-built page blocks, layouts, content schemas, and technical SEO out of the box, and you can override any component, layout, page, or composable with a single local file whenever you need something custom.

        Everything you don't override stays upgradeable through a normal package update—and your repository stays small, readable, and focused on your actual product and content.

    - question: Can it only be used for my marketing site?
      answer: |
        Nuxtify is designed to be extended. Because it's a standard Nuxt module, you have full access to Nuxt's server routes, middleware, and ecosystem.

        - Wanna connect to a custom database? Go for it!
        - Add an AI chatbot? Sure!
        - Dig into [programmatic SEO](https://ahrefs.com/blog/programmatic-seo/)? Now you're talkin'!
        - Long running, private and secure background task? Done.
        - Authentication using your favorite provider? Piece of cake.
        - Connect to some obscure API that spits back [Chuck Norris jokes](https://api.chucknorris.io/)? Absolutely!

        **Whatever you can imagine, you can build with Nuxtify.**

    - question: Can I bring my own email provider?
      answer: |
        Absolutely.

        **Nuxtify is email provider agnostic.** This means you can use whatever tool you prefer to stay in touch with your subscribers.

        Functionally, this means you can either:

        1. Embed an email form from your provider, or
        2. Use the built-in Nuxtify email form component and send the subscriber data to your provider.

    - question: What is the tech stack?
      answer: |
        Nuxtify is built on a modern, proven stack designed for long-term maintainability and developer experience.

        It leverages [Nuxt](https://nuxt.com/) (a full-stack web framework), [Vuetify](https://vuetifyjs.com/) (an established, accessible UI component library), and [Nuxt Content](https://content.nuxt.com/) for local, typed Markdown content.

        Out of the box, Nuxtify comes pre-configured with essential Nuxt modules and utilities for [SEO](https://nuxtseo.com/), [image optimization](https://image.nuxt.com/), and more.

        You have complete freedom in choosing your [hosting provider](https://nuxt.com/deploy) and [rendering mode](https://nuxt.com/docs/guide/concepts/rendering) (SSR, SSG, SPA)—even down to the [specific route path](https://nuxt.com/docs/guide/concepts/rendering#hybrid-rendering) 🤯

    - question: More questions?
      answer: |
        [Reach out](/contact) and I'll do my best to answer them!
  ---
  ::
:::
