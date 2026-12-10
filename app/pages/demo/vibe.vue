<script setup lang="ts">
definePageMeta({
  layout: false,
})

useSeoMeta({
  title: 'Vibe Coding Websites Without the Spaghetti',
  description: 'Interactive 5-minute slide deck showing how humans and AI coding agents build maintainable websites with less token burn on Nuxtify.',
})

interface SlideMeta {
  id: number
  label: string
}

interface ThemePreset {
  id: string
  name: string
  primary: string
  secondary: string
  onSecondary: string
  surface: string
  cardBg: string
  cardBorder: string
  cardShadow: string
  cardVariant: 'outlined' | 'elevated' | 'tonal'
  alertVariant: 'tonal' | 'outlined' | 'flat'
  rounded: string
  roundedCss: string
  cardRounded: string
  cardRoundedCss: string
}

const slides: SlideMeta[] = [
  { id: 1, label: 'Hook' },
  { id: 2, label: 'The Trap' },
  { id: 3, label: 'Meet Nuxtify' },
  { id: 4, label: 'Brand Control' },
  { id: 5, label: 'Plain Markdown' },
  { id: 6, label: 'Real Proof' },
  { id: 7, label: '2026 Case Study' },
  { id: 8, label: 'Try It Today' },
]

const caseStudyProjects = [
  { name: 'Elora', url: 'https://elora.fm', label: 'SaaS' },
  { name: 'Nuxtify', url: 'https://nuxtify.dev', label: 'framework' },
  { name: 'Micless', url: 'https://micless.com', label: 'podcast' },
]

const currentSlide = ref(0)
const showUnderHood = ref(false)
const isFullscreen = ref(false)
const copiedPrompt = ref(false)
const zoomOptions = [100, 125, 150] as const
type ZoomLevel = (typeof zoomOptions)[number]
const zoomLevel = ref<ZoomLevel>(100)
const zoomMenuOpen = ref(false)
const zoomMenuRef = ref<HTMLElement | null>(null)

const deckZoomStyle = computed(() => {
  if (zoomLevel.value === 100) {
    return {}
  }
  const scale = zoomLevel.value / 100
  return {
    zoom: String(scale),
    minHeight: `calc(100vh / ${scale})`,
  }
})

function setZoom(level: ZoomLevel) {
  zoomLevel.value = level
  zoomMenuOpen.value = false
}

function handleDocumentClick(event: MouseEvent) {
  if (!zoomMenuOpen.value) return
  const target = event.target as Node | null
  if (target && zoomMenuRef.value && !zoomMenuRef.value.contains(target)) {
    zoomMenuOpen.value = false
  }
}

const themePresets: ThemePreset[] = [
  {
    id: 'nuxtify',
    name: 'Nuxtify',
    primary: '#020420',
    secondary: '#00DC82',
    onSecondary: '#020420',
    surface: '#FFFFFF',
    cardBg: '#FFFFFF',
    cardBorder: '1px solid rgba(2, 4, 32, 0.16)',
    cardShadow: 'none',
    cardVariant: 'outlined',
    alertVariant: 'tonal',
    rounded: '0',
    roundedCss: '0px',
    cardRounded: '0',
    cardRoundedCss: '0px',
  },
  {
    id: 'fintech',
    name: 'Fintech Navy',
    primary: '#0F172A',
    secondary: '#0EA5E9',
    onSecondary: '#FFFFFF',
    surface: '#F0F9FF',
    cardBg: '#FFFFFF',
    cardBorder: '1px solid rgba(14, 165, 233, 0.2)',
    cardShadow: '0 8px 20px -6px rgba(15, 23, 42, 0.14)',
    cardVariant: 'elevated',
    alertVariant: 'outlined',
    rounded: '\'md\'',
    roundedCss: '6px',
    cardRounded: '\'lg\'',
    cardRoundedCss: '12px',
  },
  {
    id: 'studio',
    name: 'Warm Studio',
    primary: '#292524',
    secondary: '#F97316',
    onSecondary: '#FFFFFF',
    surface: '#FFF7ED',
    cardBg: '#FFEDD5',
    cardBorder: '1px solid transparent',
    cardShadow: 'none',
    cardVariant: 'tonal',
    alertVariant: 'flat',
    rounded: '\'pill\'',
    roundedCss: '9999px',
    cardRounded: '\'xl\'',
    cardRoundedCss: '18px',
  },
  {
    id: 'editorial',
    name: 'News Plum',
    primary: '#1E1B4B',
    secondary: '#EC4899',
    onSecondary: '#FFFFFF',
    surface: '#FDF2F8',
    cardBg: '#FFFFFF',
    cardBorder: '2px solid rgba(236, 72, 153, 0.35)',
    cardShadow: '0 6px 16px -6px rgba(236, 72, 153, 0.22)',
    cardVariant: 'outlined',
    alertVariant: 'tonal',
    rounded: '\'lg\'',
    roundedCss: '10px',
    cardRounded: '\'lg\'',
    cardRoundedCss: '12px',
  },
]

const selectedThemeId = ref(themePresets[0]!.id)

const activeTheme = computed<ThemePreset>(() => {
  return themePresets.find(preset => preset.id === selectedThemeId.value) || themePresets[0]!
})

const vuetifySnippet = computed(() => {
  const theme = activeTheme.value
  return `export default defineVuetifyConfiguration({
  theme: {
    themes: {
      light: {
        colors: {
          primary: '${theme.primary}',
          secondary: '${theme.secondary}',
        },
      },
    },
  },
  defaults: {
    VBtn: { color: 'secondary', rounded: ${theme.rounded} },
    VCard: { variant: '${theme.cardVariant}', rounded: ${theme.cardRounded} },
    VAlert: { variant: '${theme.alertVariant}', rounded: ${theme.cardRounded} },
  },
})`
})

interface InlineToken {
  type: 'text' | 'secondary' | 'primary' | 'code' | 'bold' | 'italic'
  value: string
}

interface ParsedHeroLink {
  text: string
  variant: 'primary' | 'text' | 'outlined'
  prependIcon?: string
  appendIcon?: string
}

const defaultDemoMarkdown = `::PageHero
---
align: left
links:
  - text: View This File on GitHub
    href: https://github.com/nuxtify-dev/nuxtify.dev/blob/main/content/demo.md
  - text: Open the Slide Deck
    to: /demo/vibe
    variant: text
---
#title
One Markdown File. [A Wholee Landing Page.]{.text-secondary}

#description
Every section on this page—hero, callout banner, feature grid, FAQ, mobile layout, and SEO metadata—comes from a single human-readable file: \`content/demo.md\`. Zero custom HTML, CSS, or layout code required.
::`

const demoMarkdownInput = ref(defaultDemoMarkdown)

const isDemoMarkdownModified = computed(() => demoMarkdownInput.value !== defaultDemoMarkdown)

function resetDemoMarkdown() {
  demoMarkdownInput.value = defaultDemoMarkdown
}

function parseInlineTokens(input: string): InlineToken[] {
  const tokens: InlineToken[] = []
  const pattern = /\[([^\]]+)\]\{\.text-(secondary|primary)\}|`([^`]+)`|\*\*([^*]+)\*\*|_([^_]+)_/g
  let lastIndex = 0

  for (const match of input.matchAll(pattern)) {
    const matchIndex = match.index ?? 0
    if (matchIndex > lastIndex) {
      tokens.push({ type: 'text', value: input.slice(lastIndex, matchIndex) })
    }

    if (match[1] && (match[2] === 'secondary' || match[2] === 'primary')) {
      tokens.push({ type: match[2], value: match[1] })
    } else if (match[3]) {
      tokens.push({ type: 'code', value: match[3] })
    } else if (match[4]) {
      tokens.push({ type: 'bold', value: match[4] })
    } else if (match[5]) {
      tokens.push({ type: 'italic', value: match[5] })
    }

    lastIndex = matchIndex + match[0].length
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', value: input.slice(lastIndex) })
  }

  return tokens
}

const parsedDemoHero = computed(() => {
  const raw = demoMarkdownInput.value

  let align: 'left' | 'center' | 'right' = 'left'
  const links: ParsedHeroLink[] = []

  const frontmatterMatch = raw.match(/---\r?\n([\s\S]*?)\r?\n---/)
  if (frontmatterMatch?.[1]) {
    const fm = frontmatterMatch[1]
    const alignMatch = fm.match(/^\s*align:\s*(left|center|right)\s*$/m)
    if (alignMatch?.[1] === 'center' || alignMatch?.[1] === 'right' || alignMatch?.[1] === 'left') {
      align = alignMatch[1]
    }

    const lines = fm.split(/\r?\n/)
    let inLinks = false
    let currentLink: ParsedHeroLink | null = null

    for (const line of lines) {
      if (/^\s*links:\s*$/.test(line)) {
        inLinks = true
        continue
      }
      if (!inLinks) continue

      const itemStart = line.match(/^\s*-\s+text:\s*(.+)$/)
      if (itemStart?.[1]) {
        if (currentLink) links.push(currentLink)
        const text = itemStart[1].trim().replace(/^['"]|['"]$/g, '')
        currentLink = { text, variant: 'primary' }
        continue
      }

      if (currentLink) {
        const variantMatch = line.match(/^\s+variant:\s*(.+)$/)
        if (variantMatch?.[1]) {
          const val = variantMatch[1].trim().replace(/^['"]|['"]$/g, '')
          if (val === 'text' || val === 'outlined') {
            currentLink.variant = val
          }
          continue
        }

        const prependMatch = line.match(/^\s+prependIcon:\s*(.+)$/)
        if (prependMatch?.[1]) {
          currentLink.prependIcon = prependMatch[1].trim().replace(/^['"]|['"]$/g, '')
          continue
        }

        const appendMatch = line.match(/^\s+appendIcon:\s*(.+)$/)
        if (appendMatch?.[1]) {
          currentLink.appendIcon = appendMatch[1].trim().replace(/^['"]|['"]$/g, '')
          continue
        }

        const hrefMatch = line.match(/^\s+href:\s*(.+)$/)
        if (hrefMatch?.[1] && !currentLink.prependIcon && hrefMatch[1].includes('github.com')) {
          currentLink.prependIcon = 'mdi-github'
          continue
        }

        const toMatch = line.match(/^\s+to:\s*(.+)$/)
        if (toMatch?.[1] && !currentLink.appendIcon && toMatch[1].includes('/demo/vibe')) {
          currentLink.appendIcon = 'mdi-presentation-play'
          continue
        }

        if (/^\S/.test(line)) {
          inLinks = false
        }
      }
    }
    if (currentLink) links.push(currentLink)
  }

  const body = raw
    .replace(/^::PageHero\r?\n/, '')
    .replace(/---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
    .replace(/\r?\n::\s*$/, '')

  const titleMatch = body.match(/#title\r?\n([\s\S]*?)(?=\r?\n#[a-zA-Z]|$)/)
  const descMatch = body.match(/#description\r?\n([\s\S]*?)(?=\r?\n#[a-zA-Z]|$)/)

  const titleText = (titleMatch?.[1] || '').trim()
  const descText = (descMatch?.[1] || '').trim()

  return {
    align,
    textAlignClass: align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left',
    linksJustifyClass: align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start',
    titleTokens: parseInlineTokens(titleText),
    descriptionTokens: parseInlineTokens(descText),
    links,
  }
})

const agentStarterPrompt = `Build a website using the official Nuxtify Starter template (@nuxtify/cms + Nuxt 4 + Vuetify 3 + Nuxt Content v3).

Start from https://github.com/nuxtify-dev/starter:
- If in an empty directory, run \`npx giget@latest gh:nuxtify-dev/starter .\` (or into \`my-site\`) and \`npm install\`.
- Follow the pre-installed AGENTS.md and read:
  - https://nuxtify.dev/llms.txt
  - https://nuxtify.dev/docs/getting-started/build-with-ai.md

Project brief:
- Brand name: [Your Project Name]
- Tagline: [One sentence describing what you offer]
- Brand colors: primary [#020420], secondary [#00DC82]
- Pages to create: [Home (/), About (/about), Contact (/contact)]

Keep the repo lean: rely on @nuxtify/cms layouts, pre-built page blocks, and vuetify.config.ts defaults instead of creating custom headers, footers, or CSS files. (Comes ready for Cloudflare Workers, or adjust nuxt.config.ts to deploy anywhere.)`

const spaghettiFiles = [
  'components/Navbar.vue',
  'components/NavbarMobileFix2.vue',
  'components/FooterFinal.vue',
  'components/HeroSectionOld.vue',
  'components/HeroSectionNew.vue',
  'components/CardGridCopy.vue',
  'styles/custom-overrides.css',
  'styles/mobile-hotfix.css',
  'utils/manual-sitemap.ts',
  'utils/seo-meta-helper.ts',
  '... +37 more generated files',
]

const nuxtifyFiles = [
  { path: 'nuxt.config.ts', role: 'Enable @nuxtify/cms' },
  { path: 'vuetify.config.ts', role: 'Brand colors & styles' },
  { path: 'app/app.config.ts', role: 'Logo, nav menu, footer links' },
  { path: 'content.config.ts', role: 'Content collection definitions' },
  { path: 'content/index.md', role: 'Home page in plain Markdown' },
  { path: 'content/demo.md', role: 'Any new page = 1 Markdown file' },
]

const totalSlides = slides.length

const isLastSlide = computed(() => currentSlide.value === totalSlides - 1)

function goToSlide(index: number) {
  const clamped = Math.max(0, Math.min(totalSlides - 1, index))
  currentSlide.value = clamped
  if (import.meta.client) {
    window.history.replaceState(null, '', `#${clamped + 1}`)
  }
}

function nextSlide() {
  if (currentSlide.value < totalSlides - 1) {
    goToSlide(currentSlide.value + 1)
  }
}

function prevSlide() {
  if (currentSlide.value > 0) {
    goToSlide(currentSlide.value - 1)
  }
}

async function toggleFullscreen() {
  if (!import.meta.client) return
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen?.()
  } else {
    await document.exitFullscreen?.()
  }
}

async function copyPrompt() {
  if (!import.meta.client) return
  try {
    await navigator.clipboard.writeText(agentStarterPrompt)
    copiedPrompt.value = true
    window.setTimeout(() => {
      copiedPrompt.value = false
    }, 2500)
  } catch {
    copiedPrompt.value = false
  }
}

function handleKeydown(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  const isEditingText = Boolean(
    target && (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable),
  )

  if (event.key === 'Escape') {
    if (zoomMenuOpen.value) {
      zoomMenuOpen.value = false
      return
    }
    if (isEditingText && target) {
      target.blur()
      return
    }
  }

  if (isEditingText) {
    return
  }

  const isInteractive = Boolean(target && ['BUTTON', 'A'].includes(target.tagName))

  if (event.key === 'ArrowRight' || event.key === 'PageDown') {
    event.preventDefault()
    nextSlide()
  } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
    event.preventDefault()
    prevSlide()
  } else if (event.key === ' ' && !isInteractive) {
    event.preventDefault()
    nextSlide()
  } else if (event.key === 'Home') {
    event.preventDefault()
    goToSlide(0)
  } else if (event.key === 'End') {
    event.preventDefault()
    goToSlide(totalSlides - 1)
  }
}

function handleFullscreenChange() {
  if (!import.meta.client) return
  isFullscreen.value = Boolean(document.fullscreenElement)
}

onMounted(() => {
  if (window.innerWidth >= 1280) {
    zoomLevel.value = 150
  }
  const hashNum = Number.parseInt(window.location.hash.replace('#', ''), 10)
  if (!Number.isNaN(hashNum) && hashNum >= 1 && hashNum <= totalSlides) {
    currentSlide.value = hashNum - 1
  }
  window.addEventListener('keydown', handleKeydown)
  document.addEventListener('click', handleDocumentClick)
  document.addEventListener('fullscreenchange', handleFullscreenChange)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('click', handleDocumentClick)
  document.removeEventListener('fullscreenchange', handleFullscreenChange)
})
</script>

<template>
  <v-app>
    <div
      class="deck-shell d-flex flex-column"
      :style="deckZoomStyle"
    >
      <!-- Top Bar -->
      <header class="deck-header d-flex align-center justify-space-between px-4 px-md-8 py-3">
        <div class="d-flex align-center ga-3">
          <NuxtLink
            to="/"
            class="d-inline-flex align-center text-decoration-none"
            aria-label="Nuxtify Home"
          >
            <img
              src="/img/nuxtify-logo-light.png"
              alt="Nuxtify"
              height="26"
            >
          </NuxtLink>
        </div>

        <div class="d-flex align-center ga-2">
          <v-btn
            to="/demo"
            variant="text"
            size="small"
            color="primary"
            prepend-icon="mdi-open-in-new"
            target="_blank"
          >
            Live Demo
          </v-btn>
          <div
            ref="zoomMenuRef"
            class="zoom-dropdown d-none d-md-inline-flex position-relative"
          >
            <v-btn
              variant="text"
              size="small"
              color="primary"
              prepend-icon="mdi-magnify-plus-outline"
              append-icon="mdi-chevron-down"
              :aria-expanded="zoomMenuOpen"
              aria-haspopup="menu"
              :aria-label="`Deck zoom level (${zoomLevel}%)`"
              @click="zoomMenuOpen = !zoomMenuOpen"
            >
              {{ zoomLevel }}%
            </v-btn>
            <v-card
              v-if="zoomMenuOpen"
              elevation="4"
              border
              class="zoom-dropdown-menu"
              role="menu"
            >
              <v-list
                density="compact"
                class="py-1"
              >
                <v-list-item
                  v-for="option in zoomOptions"
                  :key="option"
                  :active="zoomLevel === option"
                  color="primary"
                  role="menuitemradio"
                  :aria-checked="zoomLevel === option"
                  @click="setZoom(option)"
                >
                  <template #append>
                    <v-icon
                      v-if="zoomLevel === option"
                      icon="mdi-check"
                      size="16"
                      class="ml-3"
                    />
                  </template>
                  <v-list-item-title class="text-body-2 font-weight-medium">
                    {{ option }}%
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-card>
          </div>
          <v-btn
            :icon="isFullscreen ? 'mdi-fullscreen-exit' : 'mdi-fullscreen'"
            variant="text"
            size="small"
            color="primary"
            :aria-label="isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'"
            class="d-none d-md-inline-flex"
            @click="toggleFullscreen"
          />
          <span class="text-body-2 font-weight-bold text-medium-emphasis ml-1">
            {{ currentSlide + 1 }} / {{ totalSlides }}
          </span>
        </div>
      </header>

      <!-- Main Slide Canvas -->
      <main class="deck-stage flex-grow-1 d-flex align-center justify-center px-4 px-md-10 py-6">
        <v-container
          max-width="1120"
          class="pa-0"
        >
          <!-- SLIDE 1: HOOK -->
          <section
            v-if="currentSlide === 0"
            class="text-center py-6 py-md-10"
          >
            <h1 class="text-h3 text-sm-h2 text-md-h1 font-weight-bold deck-title mb-6">
              Vibe coding is easy.
              <br>
              <span class="text-secondary">Owning a site isn't.</span>
            </h1>

            <p class="text-h6 text-md-h5 text-medium-emphasis mx-auto mb-10 deck-subtitle">
              Why using a real web framework with your agent means less token burn, more maintainable code, and a site you can actually update.
            </p>

            <div class="d-flex flex-wrap justify-center ga-4">
              <v-btn
                color="primary"
                size="x-large"
                append-icon="mdi-arrow-right"
                @click="nextSlide"
              >
                Start Deck
              </v-btn>
            </div>
          </section>

          <!-- SLIDE 2: THE TRAP -->
          <section v-else-if="currentSlide === 1">
            <div class="d-flex flex-column flex-md-row align-md-end justify-space-between mb-6 ga-4">
              <div class="flex-grow-1 min-w-0">
                <h2 class="text-h4 text-md-h3 font-weight-bold">
                  Looks great on the surface. Spaghetti underneath.
                </h2>
              </div>

              <v-btn-toggle
                v-model="showUnderHood"
                mandatory
                color="primary"
                variant="outlined"
                divided
                class="flex-shrink-0 trap-toggle"
              >
                <v-btn :value="false">
                  <v-icon
                    icon="mdi-monitor"
                    start
                  />
                  Surface
                </v-btn>
                <v-btn :value="true">
                  <v-icon
                    icon="mdi-code-braces"
                    start
                  />
                  Under the Hood
                </v-btn>
              </v-btn-toggle>
            </div>

            <!-- Surface View (Ultra Vibe-Coded Dark Purple Mockup) -->
            <v-card
              v-if="!showUnderHood"
              variant="flat"
              class="vibe-browser overflow-hidden"
            >
              <div class="vibe-browser-bar d-flex align-center justify-space-between px-4 py-3">
                <div class="d-flex align-center ga-2">
                  <span class="dot dot-red" />
                  <span class="dot dot-yellow" />
                  <span class="dot dot-green" />
                  <span class="text-caption vibe-muted ml-2">nexusflow-ai.vercel.app</span>
                </div>
                <span class="vibe-prompt-badge">
                  ✨ Only 2 prompts!
                </span>
              </div>

              <div class="vibe-hero text-center px-6 py-7 px-md-10">
                <div class="vibe-overline d-inline-flex align-center ga-2 mb-4">
                  <span class="vibe-blink-dot" />
                  <span>NOW IN PUBLIC BETA · AI-POWERED 2.0 ✨</span>
                </div>

                <div class="text-h4 text-md-h3 font-weight-bold vibe-gradient-title mb-3">
                  Supercharge Your Workflow With AI
                </div>

                <p class="text-body-1 vibe-muted mx-auto mb-6 deck-subtitle">
                  Unleash 10x productivity with the next-gen AI platform. Polished dark mode, neon gradients, and glowing glass cards.
                </p>

                <div class="d-flex flex-wrap justify-center ga-3 mb-7">
                  <button
                    type="button"
                    class="vibe-cta-primary font-weight-bold"
                    @click="showUnderHood = true"
                  >
                    🔍 Now Peek Under the Hood →
                  </button>
                  <button
                    type="button"
                    class="vibe-cta-secondary font-weight-medium"
                    @click="showUnderHood = true"
                  >
                    ⚡ Watch Demo
                  </button>
                </div>

                <v-row
                  dense
                  class="text-left"
                >
                  <v-col
                    cols="12"
                    sm="4"
                  >
                    <div class="vibe-mini-card pa-3 h-100">
                      <div class="text-subtitle-2 font-weight-bold text-white mb-1">
                        🚀 Blazing Fast
                      </div>
                      <div class="text-caption vibe-muted">
                        Ship ideas at warp speed with zero friction.
                      </div>
                    </div>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="4"
                  >
                    <div class="vibe-mini-card pa-3 h-100">
                      <div class="text-subtitle-2 font-weight-bold text-white mb-1">
                        ✨ AI-Native Magic
                      </div>
                      <div class="text-caption vibe-muted">
                        Autonomous workflows powered by neural synergy.
                      </div>
                    </div>
                  </v-col>
                  <v-col
                    cols="12"
                    sm="4"
                  >
                    <div class="vibe-mini-card pa-3 h-100">
                      <div class="text-subtitle-2 font-weight-bold text-white mb-1">
                        🔮 10x Scale
                      </div>
                      <div class="text-caption vibe-muted">
                        Built for dreamers, founders, and visionaries.
                      </div>
                    </div>
                  </v-col>
                </v-row>
              </div>
            </v-card>

            <!-- Under the Hood Comparison -->
            <v-row v-else>
              <v-col
                cols="12"
                md="6"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-6 trap-card-bad"
                >
                  <div class="d-flex align-center justify-space-between mb-4">
                    <div class="text-h6 font-weight-bold text-error">
                      Prompted from scratch
                    </div>
                    <v-chip
                      size="small"
                      color="error"
                      variant="flat"
                    >
                      47 files
                    </v-chip>
                  </div>

                  <pre class="code-block mb-4">{{ spaghettiFiles.join('\n') }}</pre>

                  <div class="d-flex flex-column ga-2 text-body-2 font-weight-medium">
                    <div class="d-flex align-center ga-2">
                      <v-icon
                        icon="mdi-close-circle"
                        color="error"
                        size="small"
                      />
                      <span>Boilerplate &amp; layout code gets <strong>expensive to fix</strong></span>
                    </div>
                    <div class="d-flex align-center ga-2">
                      <v-icon
                        icon="mdi-close-circle"
                        color="error"
                        size="small"
                      />
                      <span>Every small tweak <strong>burns more AI tokens</strong></span>
                    </div>
                    <div class="d-flex align-center ga-2">
                      <v-icon
                        icon="mdi-close-circle"
                        color="error"
                        size="small"
                      />
                      <span>Hard trust your agent without knowing <strong>what actually changed</strong></span>
                    </div>
                  </div>
                </v-card>
              </v-col>

              <v-col
                cols="12"
                md="6"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-6 trap-card-good"
                >
                  <div class="d-flex align-center justify-space-between mb-4">
                    <div class="text-h6 font-weight-bold text-primary">
                      Built on Nuxtify
                    </div>
                    <v-chip
                      size="small"
                      color="secondary"
                      variant="flat"
                      class="text-primary font-weight-bold"
                    >
                      4 config files
                    </v-chip>
                  </div>

                  <div class="d-flex flex-column ga-2 mb-5">
                    <div
                      v-for="file in nuxtifyFiles"
                      :key="file.path"
                      class="d-flex flex-column flex-sm-row align-start align-sm-center justify-sm-between ga-1 ga-sm-3 px-3 py-2 rounded bg-white border text-body-2"
                    >
                      <code class="font-weight-bold text-primary">{{ file.path }}</code>
                      <span class="text-caption text-medium-emphasis text-sm-right">{{ file.role }}</span>
                    </div>
                  </div>

                  <div class="d-flex flex-column ga-2 text-body-2 font-weight-medium">
                    <div class="d-flex align-center ga-2">
                      <v-icon
                        icon="mdi-check-circle"
                        color="secondary"
                        size="small"
                      />
                      <span>Framework owns the plumbing so your <strong>repo stays tiny</strong></span>
                    </div>
                    <div class="d-flex align-center ga-2">
                      <v-icon
                        icon="mdi-check-circle"
                        color="secondary"
                        size="small"
                      />
                      <span>Agents <strong>spend tokens on your ideas</strong>, not glue code</span>
                    </div>
                    <div class="d-flex align-center ga-2">
                      <v-icon
                        icon="mdi-check-circle"
                        color="secondary"
                        size="small"
                      />
                      <span><strong>Readable files</strong> you can edit yourself anytime</span>
                    </div>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </section>

          <!-- SLIDE 3: MEET NUXTIFY -->
          <section v-else-if="currentSlide === 2">
            <div class="text-center mb-8">
              <h2 class="text-h4 text-md-h2 font-weight-bold mb-3">
                Meet Nuxtify. The Website Framework for <span class="text-secondary">Humans and AI Agents</span>
              </h2>
              <p class="text-h6 text-medium-emphasis mx-auto deck-subtitle">
                Built on Nuxt &amp; Vuetify. Open source and MIT Licensed.
              </p>
            </div>

            <v-row>
              <v-col
                cols="12"
                md="4"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-6 bg-white"
                >
                  <v-icon
                    icon="mdi-lightning-bolt-outline"
                    color="secondary"
                    size="40"
                    class="mb-4"
                  />
                  <h3 class="text-h5 font-weight-bold mb-2">
                    Less Code, Less Tokens
                  </h3>
                  <p class="text-body-1 text-medium-emphasis mb-0">
                    Agents build with a block library instead of creating components from scratch.
                  </p>
                </v-card>
              </v-col>

              <v-col
                cols="12"
                md="4"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-6 bg-white"
                >
                  <v-icon
                    icon="mdi-shield-check-outline"
                    color="secondary"
                    size="40"
                    class="mb-4"
                  />
                  <h3 class="text-h5 font-weight-bold mb-2">
                    Engineered for Production
                  </h3>
                  <p class="text-body-1 text-medium-emphasis mb-0">
                    Fast, secure, mobile optimized, accessible, and SEO-ready.
                  </p>
                </v-card>
              </v-col>

              <v-col
                cols="12"
                md="4"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-6 bg-white"
                >
                  <v-icon
                    icon="mdi-file-document-edit-outline"
                    color="secondary"
                    size="40"
                    class="mb-4"
                  />
                  <h3 class="text-h5 font-weight-bold mb-2">
                    Human-Readable Files
                  </h3>
                  <p class="text-body-1 text-medium-emphasis mb-0">
                    Plain Markdown and tiny config files so you understand what your agent wrote.
                  </p>
                </v-card>
              </v-col>
            </v-row>
          </section>

          <!-- SLIDE 4: LIVE DEMO #1 — INSTANT BRAND CONTROL -->
          <section v-else-if="currentSlide === 3">
            <div class="d-flex flex-column flex-md-row align-md-end justify-space-between mb-6 ga-4">
              <div>
                <h2 class="text-h4 text-md-h3 font-weight-bold">
                  Escape vibe-coded sameness.
                </h2>
              </div>

              <div class="d-flex flex-wrap ga-2">
                <v-btn
                  v-for="preset in themePresets"
                  :key="preset.id"
                  :variant="selectedThemeId === preset.id ? 'flat' : 'outlined'"
                  :color="selectedThemeId === preset.id ? 'black' : 'primary'"
                  size="small"
                  @click="selectedThemeId = preset.id"
                >
                  <span
                    class="swatch-dot mr-2"
                    :style="{ backgroundColor: preset.secondary }"
                  />
                  {{ preset.name }}
                </v-btn>
              </div>
            </div>

            <v-row align="stretch">
              <!-- Live Re-skinned Mini Site -->
              <v-col
                cols="12"
                md="7"
              >
                <v-card
                  variant="outlined"
                  class="h-100 overflow-hidden"
                  :style="{ backgroundColor: activeTheme.surface }"
                >
                  <div
                    class="px-5 py-3 d-flex align-center justify-space-between"
                    :style="{ backgroundColor: activeTheme.primary, color: '#FFFFFF' }"
                  >
                    <span class="font-weight-bold d-inline-flex align-center ga-2">
                      <span
                        class="swatch-dot"
                        :style="{ backgroundColor: activeTheme.secondary }"
                      />
                      YourBrand
                    </span>
                    <div class="d-flex align-center ga-4 text-caption">
                      <span class="opacity-80">Features</span>
                      <span class="opacity-80">Pricing</span>
                      <span
                        class="px-2 py-1 font-weight-bold"
                        :style="{
                          backgroundColor: activeTheme.secondary,
                          color: activeTheme.onSecondary,
                          borderRadius: activeTheme.roundedCss,
                        }"
                      >
                        Sign Up
                      </span>
                    </div>
                  </div>

                  <div class="pa-5 pa-md-6">
                    <h3
                      class="text-h4 font-weight-bold mb-2"
                      :style="{ color: activeTheme.primary }"
                    >
                      One file styles <span :style="{ color: activeTheme.secondary }">every page</span>
                    </h3>

                    <p class="text-body-2 text-medium-emphasis mb-5">
                      Vuetify's design system keeps buttons, cards, alerts, and spacing consistent—whether a human or your agent adds the next page.
                    </p>

                    <div class="d-flex flex-wrap ga-3 mb-5">
                      <button
                        type="button"
                        class="preview-btn font-weight-bold"
                        :style="{
                          backgroundColor: activeTheme.secondary,
                          color: activeTheme.onSecondary,
                          borderRadius: activeTheme.roundedCss,
                        }"
                      >
                        Get Started
                      </button>
                      <button
                        type="button"
                        class="preview-btn font-weight-bold"
                        :style="{
                          backgroundColor: 'transparent',
                          color: activeTheme.secondary,
                          border: `2px solid ${activeTheme.secondary}`,
                          borderRadius: activeTheme.roundedCss,
                        }"
                      >
                        Learn More
                      </button>
                    </div>

                    <!-- Preview VCard Row -->
                    <v-row
                      dense
                      class="mb-4"
                    >
                      <v-col
                        cols="12"
                        sm="6"
                      >
                        <div
                          class="pa-3 h-100 preview-card"
                          :style="{
                            backgroundColor: activeTheme.cardBg,
                            border: activeTheme.cardBorder,
                            boxShadow: activeTheme.cardShadow,
                            borderRadius: activeTheme.cardRoundedCss,
                          }"
                        >
                          <div
                            class="text-subtitle-2 font-weight-bold mb-1"
                            :style="{ color: activeTheme.primary }"
                          >
                            <v-icon
                              icon="mdi-palette-outline"
                              size="small"
                              class="mr-1"
                              :style="{ color: activeTheme.secondary }"
                            />
                            Global Theme
                          </div>
                          <div class="text-caption text-medium-emphasis">
                            Card radius, borders &amp; elevation follow card defaults.
                          </div>
                        </div>
                      </v-col>
                      <v-col
                        cols="12"
                        sm="6"
                      >
                        <div
                          class="pa-3 h-100 preview-card"
                          :style="{
                            backgroundColor: activeTheme.cardBg,
                            border: activeTheme.cardBorder,
                            boxShadow: activeTheme.cardShadow,
                            borderRadius: activeTheme.cardRoundedCss,
                          }"
                        >
                          <div
                            class="text-subtitle-2 font-weight-bold mb-1"
                            :style="{ color: activeTheme.primary }"
                          >
                            <v-icon
                              icon="mdi-check-decagram-outline"
                              size="small"
                              class="mr-1"
                              :style="{ color: activeTheme.secondary }"
                            />
                            Zero Drift
                          </div>
                          <div class="text-caption text-medium-emphasis">
                            New pages inherit the exact same look automatically.
                          </div>
                        </div>
                      </v-col>
                    </v-row>

                    <!-- Preview VAlert -->
                    <div
                      class="pa-3 text-caption font-weight-medium d-flex align-center ga-2 preview-alert"
                      :style="{
                        backgroundColor: activeTheme.alertVariant === 'flat'
                          ? activeTheme.secondary
                          : activeTheme.alertVariant === 'tonal'
                            ? `${activeTheme.secondary}22`
                            : 'transparent',
                        color: activeTheme.alertVariant === 'flat'
                          ? activeTheme.onSecondary
                          : activeTheme.primary,
                        border: activeTheme.alertVariant === 'outlined'
                          ? `1.5px solid ${activeTheme.secondary}`
                          : '1.5px solid transparent',
                        borderRadius: activeTheme.cardRoundedCss,
                      }"
                    >
                      <v-icon
                        icon="mdi-information-outline"
                        size="small"
                        :style="{
                          color: activeTheme.alertVariant === 'flat'
                            ? activeTheme.onSecondary
                            : activeTheme.secondary,
                        }"
                      />
                      <span>Change colors or button radius once. No asking your agent to hunt across 20 files.</span>
                    </div>
                  </div>
                </v-card>
              </v-col>

              <!-- Live Updating Config Snippet -->
              <v-col
                cols="12"
                md="5"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-5 bg-white d-flex flex-column justify-space-between"
                >
                  <div>
                    <div class="d-flex align-center justify-space-between mb-3">
                      <code class="text-body-2 font-weight-bold">vuetify.config.ts</code>
                    </div>
                    <pre class="code-block">{{ vuetifySnippet }}</pre>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </section>

          <!-- SLIDE 5: LIVE DEMO #2 — PLAIN MARKDOWN TO REAL PAGE -->
          <section v-else-if="currentSlide === 4">
            <div class="mb-6">
              <h2 class="text-h4 text-md-h3 font-weight-bold">
                Fix a typo without spending a single token.
              </h2>
            </div>

            <v-row align="stretch">
              <v-col
                cols="12"
                md="6"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-5 bg-white d-flex flex-column justify-space-between"
                >
                  <div>
                    <div class="d-flex align-center justify-space-between mb-3">
                      <code class="text-body-2 font-weight-bold">content/demo.md</code>
                      <div class="d-flex align-center ga-2">
                        <v-btn
                          v-if="isDemoMarkdownModified"
                          variant="text"
                          size="x-small"
                          color="primary"
                          prepend-icon="mdi-restore"
                          @click="resetDemoMarkdown"
                        >
                          Reset
                        </v-btn>
                        <v-chip
                          size="x-small"
                          variant="tonal"
                          color="secondary"
                          prepend-icon="mdi-circle-medium"
                        >
                          Live Editable
                        </v-chip>
                      </div>
                    </div>
                    <textarea
                      v-model="demoMarkdownInput"
                      class="code-block code-editor"
                      rows="15"
                      spellcheck="false"
                      aria-label="Edit content/demo.md Markdown live"
                    />
                  </div>

                  <div class="d-flex flex-wrap ga-2 mt-4">
                    <v-btn
                      href="https://github.com/nuxtify-dev/nuxtify.dev/blob/main/content/demo.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="text"
                      color="primary"
                      size="small"
                      prepend-icon="mdi-github"
                      append-icon="mdi-open-in-new"
                      class="mx-auto"
                    >
                      View content/demo.md on GitHub
                    </v-btn>
                  </div>
                </v-card>
              </v-col>

              <v-col
                cols="12"
                md="6"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-6 bg-white d-flex flex-column justify-space-between"
                >
                  <div>
                    <div class="text-caption font-weight-bold text-medium-emphasis mb-2">
                      <span class="text-uppercase">Final Output</span> · /demo
                    </div>

                    <div class="border bg-white overflow-hidden mb-4">
                      <div
                        class="pa-5"
                        :class="parsedDemoHero.textAlignClass"
                      >
                        <div class="text-h4 font-weight-bold mb-2">
                          <template
                            v-for="(token, index) in parsedDemoHero.titleTokens"
                            :key="`title-${index}`"
                          >
                            <span
                              v-if="token.type === 'secondary'"
                              class="text-secondary"
                            >{{ token.value }}</span>
                            <span
                              v-else-if="token.type === 'primary'"
                              class="text-primary"
                            >{{ token.value }}</span>
                            <code v-else-if="token.type === 'code'">{{ token.value }}</code>
                            <strong v-else-if="token.type === 'bold'">{{ token.value }}</strong>
                            <em v-else-if="token.type === 'italic'">{{ token.value }}</em>
                            <template v-else>
                              {{ token.value }}
                            </template>
                          </template>
                        </div>
                        <p class="text-body-2 text-medium-emphasis mb-4">
                          <template
                            v-for="(token, index) in parsedDemoHero.descriptionTokens"
                            :key="`desc-${index}`"
                          >
                            <span
                              v-if="token.type === 'secondary'"
                              class="text-secondary font-weight-medium"
                            >{{ token.value }}</span>
                            <span
                              v-else-if="token.type === 'primary'"
                              class="text-primary font-weight-medium"
                            >{{ token.value }}</span>
                            <code v-else-if="token.type === 'code'">{{ token.value }}</code>
                            <strong v-else-if="token.type === 'bold'">{{ token.value }}</strong>
                            <em v-else-if="token.type === 'italic'">{{ token.value }}</em>
                            <template v-else>
                              {{ token.value }}
                            </template>
                          </template>
                        </p>
                        <div
                          v-if="parsedDemoHero.links.length"
                          class="d-flex flex-wrap align-center ga-2"
                          :class="parsedDemoHero.linksJustifyClass"
                        >
                          <span
                            v-for="(link, index) in parsedDemoHero.links"
                            :key="`link-${index}`"
                            :class="link.variant === 'text' ? 'demo-mini-btn-text' : link.variant === 'outlined' ? 'demo-mini-btn-outlined' : 'demo-mini-btn-primary'"
                          >
                            <v-icon
                              v-if="link.prependIcon"
                              :icon="link.prependIcon"
                              size="14"
                            />
                            {{ link.text }}
                            <v-icon
                              v-if="link.appendIcon"
                              :icon="link.appendIcon"
                              size="14"
                            />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="mt-4 text-center">
                    <v-btn
                      to="/demo"
                      target="_blank"
                      variant="text"
                      color="primary"
                      size="small"
                      append-icon="mdi-open-in-new"
                    >
                      Open the Real Demo Page
                    </v-btn>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </section>

          <!-- SLIDE 6: REAL PROOF + SCALES WITH YOU -->
          <section v-else-if="currentSlide === 5">
            <div class="text-center mb-8">
              <h2 class="text-h4 text-md-h2 font-weight-bold">
                This entire website runs on Nuxtify.
              </h2>
            </div>

            <v-row class="mb-6">
              <v-col
                cols="12"
                sm="4"
              >
                <v-card
                  variant="outlined"
                  class="text-center pa-6 bg-white h-100"
                >
                  <div class="text-h2 font-weight-bold text-primary mb-1">
                    47
                  </div>
                  <div class="text-subtitle-1 font-weight-bold">
                    Markdown files (pages)
                  </div>
                  <div class="text-caption text-medium-emphasis">
                    Marketing, use cases, docs &amp; guides
                  </div>
                </v-card>
              </v-col>

              <v-col
                cols="12"
                sm="4"
              >
                <v-card
                  variant="outlined"
                  class="text-center pa-6 bg-white h-100"
                >
                  <div class="text-h2 font-weight-bold text-secondary mb-1">
                    0
                  </div>
                  <div class="text-subtitle-1 font-weight-bold">
                    Custom headers, footers, or CSS files
                  </div>
                  <div class="text-caption text-medium-emphasis">
                    All handled by Nuxtify
                  </div>
                </v-card>
              </v-col>

              <v-col
                cols="12"
                sm="4"
              >
                <v-card
                  variant="outlined"
                  class="text-center pa-6 bg-white h-100"
                >
                  <div class="text-h2 font-weight-bold text-primary mb-1">
                    18
                  </div>
                  <div class="text-subtitle-1 font-weight-bold">
                    Lines of style config
                  </div>
                  <div class="text-caption text-medium-emphasis">
                    One file controls the entire brand look
                  </div>
                </v-card>
              </v-col>
            </v-row>

            <!-- Live Machine-Readable Endpoints -->
            <div class="d-flex flex-wrap justify-center ga-3 mb-8">
              <v-btn
                href="/llms.txt"
                target="_blank"
                variant="text"
                color="primary"
                prepend-icon="mdi-robot-outline"
                append-icon="mdi-open-in-new"
              >
                /llms.txt · LLM cheat sheet
              </v-btn>
              <v-btn
                href="/sitemap.xml"
                target="_blank"
                variant="text"
                color="primary"
                prepend-icon="mdi-sitemap"
                append-icon="mdi-open-in-new"
              >
                /sitemap.xml · Auto-generated SEO
              </v-btn>
            </div>

            <!-- Progressive Upgrading Strip -->
            <v-card
              variant="tonal"
              color="primary"
              class="pa-4 pa-md-5"
            >
              <div class="d-flex flex-column flex-md-row align-center justify-space-around ga-3 text-body-1 font-weight-bold">
                <span>1. Start with one page</span>
                <v-icon
                  icon="mdi-arrow-right"
                  class="d-none d-md-inline"
                />
                <span>2. Override only when needed</span>
                <v-icon
                  icon="mdi-arrow-right"
                  class="d-none d-md-inline"
                />
                <span>3. Upgrade anytime</span>
              </div>
            </v-card>
          </section>

          <!-- SLIDE 7: 2026 CASE STUDY -->
          <section v-else-if="currentSlide === 6">
            <div class="text-center mb-5">
              <div class="d-inline-flex align-center ga-2 mb-2">
                <v-avatar size="32">
                  <img
                    src="/img/180x180-david-stack.webp"
                    alt="David Stack"
                    width="32"
                    height="32"
                  >
                </v-avatar>
                <span class="text-body-2 font-weight-bold text-medium-emphasis">
                  David Stack · Solo Developer
                </span>
              </div>
              <h2 class="text-h4 text-md-h2 font-weight-bold mb-2">
                2026 Case Study
              </h2>
              <p class="text-subtitle-1 text-medium-emphasis mx-auto deck-subtitle mb-0">
                My real numbers from a year of building multiple products with Nuxtify.
              </p>
            </div>

            <v-row class="mb-4">
              <v-col
                cols="12"
                sm="4"
              >
                <v-card
                  variant="outlined"
                  class="text-center pa-4 bg-white h-100"
                >
                  <div class="text-h4 text-md-h3 font-weight-bold text-primary mb-1">
                    $1,081.38
                  </div>
                  <div class="text-subtitle-1 font-weight-bold">
                    Total AI coding spend
                  </div>
                  <div class="text-caption text-medium-emphasis">
                    ~$90/mo avg · Frontier models
                  </div>
                </v-card>
              </v-col>

              <v-col
                cols="12"
                sm="4"
              >
                <v-card
                  variant="outlined"
                  class="text-center pa-4 bg-white h-100"
                >
                  <div class="text-h4 text-md-h3 font-weight-bold text-secondary mb-1">
                    3,816
                  </div>
                  <div class="text-subtitle-1 font-weight-bold">
                    GitHub contributions
                  </div>
                  <div class="text-caption text-medium-emphasis">
                    ~10+ updates shipped every day
                  </div>
                </v-card>
              </v-col>

              <v-col
                cols="12"
                sm="4"
              >
                <v-card
                  variant="outlined"
                  class="text-center pa-4 bg-white h-100"
                >
                  <div class="text-h4 text-md-h3 font-weight-bold text-primary mb-1">
                    3
                  </div>
                  <div class="text-subtitle-1 font-weight-bold">
                    Active products built
                  </div>
                  <div class="text-caption text-medium-emphasis">
                    Plus a handful of side projects
                  </div>
                </v-card>
              </v-col>
            </v-row>

            <!-- GitHub Contribution Screenshot + Active Projects -->
            <v-card
              variant="outlined"
              class="bg-white overflow-hidden mb-4"
            >
              <a
                href="https://github.com/davidstackio?tab=overview&from=2026-12-01&to=2026-12-31"
                target="_blank"
                rel="noopener noreferrer"
                class="case-study-heatmap-wrap d-block"
                aria-label="View David Stack's 2026 GitHub contributions"
              >
                <img
                  src="/img/demo/2026-case-study-github.png"
                  alt="David Stack's 2026 GitHub contribution graph showing 3,816 contributions"
                  class="case-study-heatmap-img"
                >
              </a>

              <div class="px-4 py-3 d-flex flex-column flex-md-row align-center justify-space-between ga-3">
                <div class="d-flex flex-wrap align-center justify-center justify-md-start ga-2">
                  <span class="text-caption font-weight-bold text-uppercase text-medium-emphasis mr-1">
                    Building:
                  </span>
                  <v-btn
                    v-for="project in caseStudyProjects"
                    :key="project.name"
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="text"
                    color="primary"
                    size="small"
                    append-icon="mdi-open-in-new"
                  >
                    {{ project.name }}
                    <span class="text-medium-emphasis ml-1 font-weight-regular">
                      ({{ project.label }})
                    </span>
                  </v-btn>
                  <v-chip
                    size="small"
                    variant="text"
                    color="primary"
                  >
                    + side projects
                  </v-chip>
                </div>

                <v-btn
                  href="https://github.com/davidstackio?tab=overview&from=2026-12-01&to=2026-12-31"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="text"
                  color="primary"
                  size="small"
                  prepend-icon="mdi-github"
                  append-icon="mdi-open-in-new"
                  class="flex-shrink-0"
                >
                  Verify on GitHub
                </v-btn>
              </div>
            </v-card>

            <!-- Takeaway Strip -->
            <v-card
              variant="tonal"
              color="primary"
              class="pa-3 pa-md-4 text-center"
            >
              <div class="text-body-1 font-weight-bold">
                A shared foundation keeps every repo lean. Put your AI budget towards features, not boilerplate.
              </div>
            </v-card>
          </section>

          <!-- SLIDE 8: TRY IT TODAY -->
          <section v-else-if="currentSlide === 7">
            <div class="text-center mb-6">
              <h2 class="text-h4 text-md-h2 font-weight-bold">
                Try Nuxtify <span class="text-secondary">today</span>
              </h2>
            </div>

            <v-row align="stretch">
              <v-col
                cols="12"
                md="5"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-6 bg-white d-flex flex-column align-center justify-center text-center"
                >
                  <img
                    src="/img/demo/vibe-qr.svg"
                    alt="QR code for nuxtify.dev/demo/vibe"
                    width="210"
                    height="210"
                    class="mb-4 border"
                  >
                  <div class="text-h6 font-weight-bold mb-1">
                    nuxtify.dev/demo/vibe
                  </div>
                  <p class="text-body-2 text-medium-emphasis mb-4">
                    Scan to keep these slides, the live demo, and the starter prompt.
                  </p>
                  <div class="d-flex flex-wrap justify-center ga-2">
                    <v-btn
                      href="https://github.com/nuxtify-dev/starter"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      color="primary"
                      size="small"
                      prepend-icon="mdi-rocket-launch-outline"
                    >
                      Nuxtify Starter
                    </v-btn>
                    <v-btn
                      to="/docs/getting-started/build-with-ai"
                      variant="outlined"
                      color="primary"
                      size="small"
                      prepend-icon="mdi-robot-outline"
                    >
                      Build with AI Guide
                    </v-btn>
                  </div>
                </v-card>
              </v-col>

              <v-col
                cols="12"
                md="7"
              >
                <v-card
                  variant="outlined"
                  class="h-100 pa-6 bg-white d-flex flex-column justify-space-between"
                >
                  <div>
                    <div class="d-flex align-center justify-space-between mb-3">
                      <span class="text-subtitle-1 font-weight-bold">
                        Paste into any coding agent
                      </span>
                    </div>
                    <pre class="code-block prompt-block">{{ agentStarterPrompt }}</pre>
                  </div>

                  <div class="d-flex flex-wrap align-center justify-space-between ga-3 mt-5">
                    <v-btn
                      :color="copiedPrompt ? 'primary' : 'secondary'"
                      size="large"
                      :prepend-icon="copiedPrompt ? 'mdi-check' : 'mdi-content-copy'"
                      @click="copyPrompt"
                    >
                      {{ copiedPrompt ? 'Copied to Clipboard!' : 'Copy Prompt' }}
                    </v-btn>

                    <v-btn
                      href="https://github.com/nuxtify-dev/cms"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="text"
                      color="primary"
                      prepend-icon="mdi-github"
                    >
                      Star on GitHub
                    </v-btn>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </section>
        </v-container>
      </main>

      <!-- Bottom Navigation Bar -->
      <footer class="deck-footer d-flex align-center justify-space-between px-4 px-md-8 py-3">
        <v-btn
          :disabled="currentSlide === 0"
          variant="text"
          aria-label="Previous slide"
          class="deck-nav-btn"
          @click="prevSlide"
        >
          <v-icon icon="mdi-arrow-left" />
          <span class="d-none d-sm-inline ml-2">Prev</span>
        </v-btn>

        <div class="d-flex align-center ga-2">
          <button
            v-for="(slide, index) in slides"
            :key="slide.id"
            type="button"
            class="slide-dot"
            :class="{ 'slide-dot-active': index === currentSlide }"
            :aria-label="`Go to slide ${index + 1}: ${slide.label}`"
            @click="goToSlide(index)"
          />
          <span class="text-caption text-medium-emphasis ml-3 d-none d-md-inline">
            ← → or Space
          </span>
        </div>

        <v-btn
          v-if="!isLastSlide"
          :disabled="isLastSlide"
          color="primary"
          variant="flat"
          aria-label="Next slide"
          class="deck-nav-btn"
          @click="nextSlide"
        >
          <span class="d-none d-sm-inline mr-2">Next</span>
          <v-icon icon="mdi-arrow-right" />
        </v-btn>
        <div
          v-else
          class="deck-nav-spacer"
        />
      </footer>
    </div>
  </v-app>
</template>

<style scoped>
.deck-shell {
  min-height: 100vh;
  background-color: #F8FAFC;
  color: #020420;
}

.deck-header,
.deck-footer {
  background-color: #FFFFFF;
  border-color: rgba(2, 4, 32, 0.08);
}

.deck-header {
  border-bottom: 1px solid rgba(2, 4, 32, 0.08);
}

.zoom-dropdown-menu {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  min-width: 112px;
  z-index: 30;
  background-color: #FFFFFF;
}

.deck-footer {
  border-top: 1px solid rgba(2, 4, 32, 0.08);
}

.deck-nav-spacer {
  width: 89px;
}

@media (max-width: 599.98px) {
  .deck-nav-btn {
    min-width: 36px;
    width: 36px;
    padding: 0;
  }

  .deck-nav-spacer {
    width: 36px;
  }
}

.deck-title {
  line-height: 1.15;
}

.deck-subtitle {
  max-width: 720px;
}

.code-block {
  margin: 0;
  padding: 14px 16px;
  background-color: #020420;
  color: #E2E8F0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.82rem;
  line-height: 1.5;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-word;
}

.prompt-block {
  max-height: 270px;
  overflow-y: auto;
}

.trap-card-bad {
  background-color: #FEF2F2;
  border-color: rgba(220, 38, 38, 0.35);
}

.trap-card-good {
  background-color: #ECFDF5;
  border-color: rgba(0, 220, 130, 0.55);
}

.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.dot-red {
  background-color: #EF4444;
}

.dot-yellow {
  background-color: #F59E0B;
}

.dot-green {
  background-color: #10B981;
}

.swatch-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.preview-btn {
  padding: 9px 18px;
  font-size: 0.875rem;
  cursor: default;
  transition: all 0.2s ease;
}

.preview-card,
.preview-alert {
  transition: all 0.2s ease;
}

.trap-toggle {
  overflow: visible;
}

.min-w-0 {
  min-width: 0;
}

.vibe-browser {
  background: radial-gradient(circle at 20% 0%, rgba(168, 85, 247, 0.28), transparent 45%),
    radial-gradient(circle at 85% 20%, rgba(236, 72, 153, 0.22), transparent 42%),
    #09090B;
  border: 1px solid rgba(168, 85, 247, 0.4);
  color: #FFFFFF;
}

.vibe-browser-bar {
  background-color: rgba(255, 255, 255, 0.04);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.vibe-muted {
  color: rgba(226, 232, 240, 0.72);
}

.vibe-prompt-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 600;
  color: #E9D5FF;
  background-color: rgba(168, 85, 247, 0.22);
  border: 1px solid rgba(192, 132, 252, 0.4);
}

.vibe-overline {
  padding: 5px 14px;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #E9D5FF;
  background-color: rgba(168, 85, 247, 0.16);
  border: 1px solid rgba(192, 132, 252, 0.4);
}

.vibe-blink-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #4ADE80;
  box-shadow: 0 0 10px #4ADE80;
  animation: vibe-pulse 1.2s ease-in-out infinite;
}

@keyframes vibe-pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.25;
    transform: scale(0.8);
  }
}

.vibe-gradient-title {
  background: linear-gradient(90deg, #FFFFFF 0%, #D8B4FE 50%, #F472B6 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.vibe-cta-primary {
  padding: 10px 20px;
  border: 0;
  border-radius: 9999px;
  color: #FFFFFF;
  background: linear-gradient(90deg, #7C3AED 0%, #EC4899 100%);
  box-shadow: 0 8px 24px -4px rgba(168, 85, 247, 0.55);
  font-size: 0.9rem;
  cursor: pointer;
}

.vibe-cta-secondary {
  padding: 10px 20px;
  border-radius: 9999px;
  color: #E9D5FF;
  background-color: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 0.9rem;
  cursor: pointer;
}

.vibe-mini-card {
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(168, 85, 247, 0.28);
}

.code-editor {
  display: block;
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.08);
  resize: vertical;
  outline: none;
  transition: box-shadow 0.15s ease;
}

.code-editor:focus {
  box-shadow: 0 0 0 2px #00DC82;
}

.demo-mini-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background-color: #4ADE80;
  color: #020420;
  font-size: 0.72rem;
}

.demo-mini-btn-outlined {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  border: 1px solid #020420;
  color: #020420;
  font-size: 0.72rem;
}

.demo-mini-btn-text {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  color: #020420;
  font-size: 0.72rem;
}

.case-study-heatmap-wrap {
  background-color: #0D1117;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(2, 4, 32, 0.08);
}

.case-study-heatmap-img {
  display: block;
  width: 100%;
  max-height: 185px;
  object-fit: contain;
  margin: 0 auto;
}

.slide-dot {
  width: 10px;
  height: 10px;
  border: 0;
  padding: 0;
  border-radius: 9999px;
  background-color: rgba(2, 4, 32, 0.18);
  cursor: pointer;
  transition: all 0.2s ease;
}

.slide-dot-active {
  width: 28px;
  background-color: #00DC82;
}
</style>
