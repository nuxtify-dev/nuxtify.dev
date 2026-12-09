<script setup lang="ts">
const { data: modules } = await useAsyncData('modules-index', () => {
  return usePublicCollection('modules').order('order', 'ASC').all()
})

const title = 'Modules'
const description = 'Explore the modular ecosystem of Nuxtify. Install versioned Nuxt modules you can override one file at a time while keeping everything else upgradeable.'

useSeoMeta({
  title: 'Modules - The Modular Nuxt & Vuetify Ecosystem',
  description,
})

useContentPageSchema(
  { title, path: '/modules' },
  {
    type: 'CollectionPage',
    headline: title,
    description,
    breadcrumbs: [{ title: 'Home', to: '/' }],
  },
)
</script>

<template>
  <PageContainer>
    <PageTitle
      :title
      :description
      align="center"
    />

    <PageBody>
      <PageGrid>
        <v-col
          v-for="item in modules"
          :key="item.path"
          cols="12"
          md="6"
        >
          <ModuleCard
            :to="item.path"
            :title="item.label || item.title"
            :package-name="item.packageName"
            :description="item.description"
            :icon="item.icon"
            :badge="item.badge"
            :badge-color="item.badgeColor"
          />
        </v-col>
      </PageGrid>

      <PageSection
        title="How the Modules Layer"
        description="Install only the highest layer your project needs—lower modules and dependencies are wired automatically."
      >
        <v-row class="align-center">
          <v-col
            cols="12"
            md="8"
          >
            <PageContentStyles>
              <p>
                Every Nuxtify module builds on <NuxtLink to="/modules/core">
                  <code>@nuxtify/core</code>
                </NuxtLink>. Installing <NuxtLink to="/modules/cms">
                  <code>@nuxtify/cms</code>
                </NuxtLink> automatically gives you <NuxtLink to="/modules/pages">
                  <code>@nuxtify/pages</code>
                </NuxtLink>, <NuxtLink to="/modules/core">
                  <code>@nuxtify/core</code>
                </NuxtLink>, Nuxt Content, Nuxt SEO, Nuxt Image, and Vuetify with zero boilerplate copying.
              </p>
              <p>
                Whenever you outgrow a default component, layout, page, or composable, drop a same-named file in your project to override it while everything else stays upgradeable via <code>npm update</code>.
              </p>
            </PageContentStyles>
            <div class="d-flex flex-wrap ga-3 mt-4">
              <v-btn
                to="/docs/getting-started/modules"
                variant="outlined"
                append-icon="mdi-arrow-right"
              >
                Architecture Docs
              </v-btn>
              <v-btn
                to="/why-nuxtify"
                variant="text"
                append-icon="mdi-chevron-right"
              >
                Why Nuxtify?
              </v-btn>
            </div>
          </v-col>

          <v-col
            cols="12"
            md="4"
          >
            <v-card
              variant="tonal"
              class="rounded-xl px-6 py-4"
            >
              <div class="text-overline text-medium-emphasis mb-2">
                Dependency Stack
              </div>
              <pre class="text-body-2 overflow-x-auto ma-0"><code>@nuxtify/cms
└── @nuxtify/pages
    └── @nuxtify/core

@nuxtify/app
└── @nuxtify/core</code></pre>
            </v-card>
          </v-col>
        </v-row>
      </PageSection>

      <PageCta
        title="Build on a Foundation That Grows with You"
        description="Start with maintained defaults, override only what you outgrow, and keep your repository lean."
        variant="tonal"
        :links="[
          {
            text: 'Get Started',
            to: '/docs',
            appendIcon: 'mdi-arrow-right',
            size: 'large',
          },
          {
            text: 'Why Nuxtify?',
            to: '/why-nuxtify',
            variant: 'text',
            appendIcon: 'mdi-chevron-right',
            size: 'large',
          },
        ]"
      />
    </PageBody>
  </PageContainer>
</template>
