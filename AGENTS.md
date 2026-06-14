# Nuxtify.dev: Marketing Site Context

**Nuxtify.dev** is the content-driven marketing site for the **Nuxtify** framework. This repository contains the source code for [nuxtify.dev](https://nuxtify.dev)—a progressive, modern, and highly-customizable boilerplate framework to launch products in minutes.

---

## 🚀 Project Overview

Nuxtify is built using **Nuxt 4** and **Vuetify 3**, pre-integrated with powerful developer tools, styling libraries, and serverless hosting capabilities:
- **UI & Theme:** [Vuetify v3](https://vuetifyjs.com/) for material design with custom thematic settings.
- **Content Engine:** [Nuxt Content v3](https://content.nuxt.com/) for markdown-driven dynamic pages, blog posts, topics, and authors.
- **Backend & Deployments:** [NuxtHub](https://hub.nuxt.com/) (Drizzle ORM + SQLite/Cloudflare D1 database).
- **Static Analysis:** ESLint paired with `mdclint` for unified JavaScript/TypeScript/Vue/Markdown validation.
- **SEO & Accessibility:** Structured JSON-LD schema generation via `nuxt-schema-org`, dynamic XML sitemaps, robots.txt, and accessibility validation via `@nuxt/a11y`.

---

## 📂 Key Architecture & File Structure

```
nuxtify.dev/
├── app/                        # Main Nuxt application directory
│   ├── app.config.ts           # App branding, footer links, and global configuration
│   └── utils/
│       └── contentSchemas.ts   # Zod schema definitions for content collections
├── content/                    # Markdown content files (.md)
│   ├── about.md
│   └── index.md
├── layers/                     # Extensible Nuxt Layers
│   └── cms/
│       └── nuxt.config.ts      # CMS specific layer settings
├── public/                     # Static assets (favicon, logos, images)
├── server/                     # Backend API & Server Routes (TypeScript)
├── content.config.ts           # Nuxt Content v3 collection configurations
├── eslint.config.mjs           # ESLint configuration incorporating markdown linting (mdclint)
├── nuxt.config.ts              # Core Nuxt configuration and modules
├── redirects.config.ts         # Centralized Nitro route rules and redirects
├── sitemap.utils.ts            # Dynamic sitemap exclusion generator for draft content
├── vuetify.config.ts           # Vuetify custom branding, components, and defaults
└── wrangler.jsonc              # Cloudflare Wrangler routing configurations
```

---

## ⚙️ Core Technical Specifications

### Nuxt Configuration (`nuxt.config.ts`)
- **Modules Loaded:**
  - `@nuxt/content` (v3)
  - `@nuxt/a11y`
  - `@nuxt/eslint`
  - `@nuxthub/core`
  - `@nuxtify/cms`
- **Database Engine:** NuxtHub configured with SQLite (`driver: 'd1'`, `dialect: 'sqlite'`).
- **Route Rules & ISR:** Incremental Static Regeneration (`isr: true`) is enabled for all paths (`/**`, `/articles/**`, `/topics/**`, `/contributors/**`).

### Vuetify Theme Config (`vuetify.config.ts`)
- **Theme Palette:**
  - `primary`: `#020420` (Dark Navy)
  - `secondary`: `#00DC82` (Nuxt Green)
- **Component Defaults:**
  - `VBtn` has been configured with `rounded: 0` (flat, modern sharp corners).

### Content Collections (`content.config.ts`)
The project utilizes Nuxt Content v3's structured collection capabilities. Collections map to schema rules inside `app/utils/contentSchemas.ts`:
- **`pages`** (`content/*.md`): Basic structure utilizing `pageSchema` (supporting custom image, aligned layouts, published dates).
- **`contributors`** (`content/contributors/*.md`): Biographies and social URLs matching `contributorSchema`.
- **`articles`** (`content/articles/*.md`): Blog articles/announcements mapped via `articleSchema`.
- **`topics`** (`content/topics/*.md`): Tags, categorizations, and topics matching `topicSchema`.

*All content collections implicitly support standard SEO fields (`robots`, `sitemap`, `schemaOrg`).*

---

## 🛠️ Development & Build Tasks

Use the following commands to install dependencies, run the application locally, and prepare production builds:

| Task | Command | Description |
|---|---|---|
| **Setup** | `npm install` | Install all workspace npm dependencies |
| **Development** | `npm run dev` | Start local development server with hot-reload at `http://localhost:3000` |
| **Build** | `npm run build` | Build the Nuxt application for Cloudflare/NuxtHub production deployment |
| **Static Gen** | `npm run generate` | Pre-render every route to static HTML files |
| **Preview** | `npm run preview` | Locally preview the built production/static assets |
| **Lint Check** | `npm run lint` | Run ESLint and Markdown validation on the codebase |
| **Lint Fix** | `npm run lint:fix`| Automatically fix lint and style violations |

---

## 💡 Development Conventions

1. **Coding Style & Linting:**
   - Stylistic rules demand comma-dangles to always be present (`always-multiline`).
   - Standard 1TBS (One True Brace Style) must be used.
   - ESLint is configured to restrict consecutive empty lines to a maximum of 1 (`@stylistic/no-multiple-empty-lines`).
   - TypeScript's `any` type is allowed, but strongly discouraged.

2. **Markdown Conventions (`mdclint`):**
   - Headings, lists, and paragraphs are verified via the `preset: 'mdc'`.
   - Custom configurations enforce underscores (`_`) for italics/emphasis.
   - Inline Vue components can be seamlessly loaded within markdown (e.g., `::v-alert{color="green"}` ... `::`).

3. **Draft Exclusion Workflow (`sitemap.utils.ts`):**
   - Markdown files in the `content/` folder marked with frontmatter property `draft: true` are dynamically excluded from the generated XML sitemaps to prevent indexing of unfinished documents.

4. **Branding Parameters:**
   - Modifying core application titles, menus, footer navigation, or support emails should be done within `app/app.config.ts` under the `nuxtify` attribute block.
