# Nuxtify.dev

Content-driven marketing site for [Nuxtify](https://nuxtify.dev), built with **Nuxt 4**, **Vuetify 3**, **Nuxt Content v3**, **@nuxtify/cms**, and **NuxtHub** (Cloudflare Workers with Nitro prerendering and D1/SQLite).

## Commands

| Task | Command | Description |
|---|---|---|
| **Install** | `npm install` | Install dependencies |
| **Dev** | `npm run dev` | Start local dev server at `http://localhost:3000` |
| **Check** | `npm run check` | Run `lint:fix` followed by `typecheck` (run before finishing changes) |
| **Lint** | `npm run lint` | Run ESLint and `mdclint` checks |
| **Lint Fix** | `npm run lint:fix` | Auto-fix ESLint and Markdown style issues |
| **Typecheck** | `npm run typecheck` | Run `nuxt typecheck` across the app |
| **Build** | `npm run build` | Build for Cloudflare Workers (`cloudflare_module` preset) |
| **Generate** | `npm run generate` | Pre-render all routes to static HTML |
| **Preview** | `npm run preview` | Locally preview the production build |

## Architecture & Key Files

```text
nuxtify.dev/
├── app/
│   ├── app.config.ts              # Branding, nav menus, footer links, emails (`nuxtify` block)
│   ├── components/
│   │   └── FooterCustom.vue       # Custom footer use-case links
│   └── pages/use-cases/           # Use-case index and [slug] detail pages
├── content/                       # Markdown pages (*.md) and use-cases/*.md
├── layers/cms/nuxt.config.ts      # CMS layer overrides (anchor links, linkChecker, ogImage)
├── public/                        # Static assets (favicon, logos)
├── content.config.ts              # Nuxt Content v3 collections
├── docs-sync.json                 # Last synced release tag & date per Nuxtify module
├── eslint.config.mjs              # ESLint + mdclint rules
├── nuxt.config.ts                 # Modules, Nitro/Cloudflare Wrangler, NuxtHub D1, SEO/sitemap
├── redirects.config.ts            # Nitro routeRules redirects
└── vuetify.config.ts              # Vuetify theme (#020420 / #00DC82) and component defaults (VBtn rounded: 0)
```

## Content Collections

Defined in `content.config.ts` using Zod schemas imported from `@nuxtify/cms/content`:

- `pages` (`content/*.md`) — `pageSchema`
- `contributors` (`content/contributors/*.md`) — `contributorSchema`
- `articles` (`content/articles/*.md`) — `articleSchema`
- `topics` (`content/topics/*.md`) — `topicSchema`
- `docs` (`content/docs/**`) — `docSchema`
- `useCases` (`content/use-cases/*.md`) — extends `pageSchema` with `label` and `related`, and merges `createSeoSchema('useCases')`

All collections include `createSeoSchema` (`robots`, `sitemap`, `schemaOrg`) and support `draft: true`, which `@nuxtify/cms` automatically excludes from `sitemap.xml` in production. The CMS `articles` and `topics` collections are disabled in `nuxt.config.ts` (and `notes` is disabled by default).

## Conventions

- **Code Style:** Enforced by ESLint (`always-multiline` comma-dangles, `1tbs` brace style, max 1 consecutive empty line, `import/order` warnings). Avoid explicit `any`.
- **Markdown (`content/**/*.md`):** Validated by `mdclint` (`preset: 'mdc'`). Use underscores (`_`) for italics/emphasis (`MD049`). MDC Vue components (e.g., `::PageHero`, `::v-alert{color="green"}`) are supported.
- **Branding & Navigation:** Update site branding, nav dropdowns, footer links, and contact emails under `nuxtify` in `app/app.config.ts`. When adding or renaming use cases, also update `app/components/FooterCustom.vue` and the `Use Cases` nav dropdown in `app/app.config.ts`.
- **Positioning & Copy:** Lead with Nuxtify's positioning as **the website framework for humans and AI agents**—a maintainable website foundation built on Nuxt and Vuetify, fully loaded with typed CMS collections, pre-built layouts and page blocks, technical SEO, and an established design system. Keep marketing copy free of low-level jargon (say _"typed CMS collections"_ and _"pre-built page blocks"_, saving Zod/MDC syntax details for technical docs), and say _instead of creating_ (not _instead of hallucinating_). Avoid leading with speed clichés (_"launch in minutes"_, _"ship weirdly fast"_) or calling Nuxtify a _"boilerplate"_, _"starter kit"_, or _"AI-native framework"_. Do not use _"our"_ or _"us"_ when referring to Nuxtify or the site—use _"the"_ or _"Nuxtify's"_ instead (e.g., _"the docs"_, not _"our docs"_).
