<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData(`module-${route.path}`, () => {
  return usePublicCollection('modules').path(route.path).first()
})

if (!page.value) {
  throw createError({
    status: 404,
    statusText: 'Module not found',
    fatal: import.meta.client,
  })
}

const { data: allModules } = await useAsyncData('modules-all', () => {
  return usePublicCollection('modules')
    .select('path', 'title', 'label', 'description', 'packageName', 'badge', 'badgeColor', 'icon', 'order')
    .order('order', 'ASC')
    .all()
})

const otherModules = computed(() => {
  const list = allModules.value || []
  return list.filter(item => item.path !== page.value?.path)
})

const breadcrumbs = computed(() => [
  { title: 'Home', to: '/' },
  { title: 'Modules', to: '/modules' },
  { title: page.value?.label || page.value?.title || '', disabled: true },
])

useSeoMeta(page.value.seo || {})
useContentPageSchema(page, {
  breadcrumbs: [
    { title: 'Home', to: '/' },
    { title: 'Modules', to: '/modules' },
  ],
})
</script>

<template>
  <PageContainer v-if="page">
    <PageTitle
      v-if="page.showTitle"
      :title="page.title"
      :description="page.description"
      :align="page.align || 'center'"
    >
      <template #overline>
        <div class="d-flex flex-wrap justify-center align-center ga-2 mb-3">
          <v-chip
            size="small"
            variant="tonal"
            :prepend-icon="page.icon"
            class="font-weight-medium"
          >
            <code>{{ page.packageName }}</code>
          </v-chip>

          <v-chip
            v-if="page.badge"
            size="small"
            variant="tonal"
            :color="page.badgeColor || 'secondary'"
            class="font-weight-medium"
          >
            {{ page.badge }}
          </v-chip>
        </div>
      </template>

      <template #actions>
        <div class="d-flex flex-wrap justify-center align-center ga-3 mt-6">
          <v-btn
            v-if="page.docsUrl"
            :to="page.docsUrl"
            color="primary"
            variant="flat"
            prepend-icon="mdi-book-open-page-variant-outline"
          >
            Documentation
          </v-btn>

          <v-btn
            v-if="page.githubUrl"
            :href="page.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            prepend-icon="mdi-github"
            append-icon="mdi-open-in-new"
          >
            GitHub
          </v-btn>

          <v-btn
            v-if="page.playgroundUrl"
            :href="page.playgroundUrl"
            target="_blank"
            rel="noopener noreferrer"
            variant="text"
            prepend-icon="mdi-play-circle-outline"
            append-icon="mdi-open-in-new"
          >
            Try Playground
          </v-btn>
        </div>
      </template>
    </PageTitle>

    <PageBody>
      <PageBreadcrumbs :breadcrumbs />

      <PageContentStyles>
        <ContentRenderer :value="page" />
      </PageContentStyles>

      <PageSection
        v-if="otherModules.length"
        title="More Modules"
        description="Explore the rest of the modular Nuxtify stack."
      >
        <PageGrid>
          <v-col
            v-for="item in otherModules"
            :key="item.path"
            cols="12"
            sm="6"
            md="4"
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
      </PageSection>
    </PageBody>
  </PageContainer>
</template>
