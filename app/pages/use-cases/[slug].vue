<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData(`use-case-${route.path}`, () => {
  return usePublicCollection('useCases').path(route.path).first()
})

if (!page.value) {
  throw createError({
    status: 404,
    statusText: 'Use case not found',
    fatal: import.meta.client,
  })
}

const { data: allUseCases } = await useAsyncData('use-cases-all', () => {
  return usePublicCollection('useCases')
    .select('path', 'title', 'label', 'description', 'stem')
    .order('title', 'ASC')
    .all()
})

const relatedUseCases = computed(() => {
  const list = allUseCases.value || []
  const currentPath = page.value?.path
  const others = list.filter(item => item.path !== currentPath)

  const preferredSlugs = page.value?.related || []
  if (preferredSlugs.length > 0) {
    const bySlug = new Map(others.map(item => [item.path.split('/').pop(), item]))
    const picked = preferredSlugs
      .map(slug => bySlug.get(slug))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))

    if (picked.length >= 3) {
      return picked.slice(0, 3)
    }

    const pickedPaths = new Set(picked.map(item => item.path))
    return [...picked, ...others.filter(item => !pickedPaths.has(item.path))].slice(0, 3)
  }

  return others.slice(0, 3)
})

const breadcrumbs = computed(() => [
  { title: 'Home', to: '/' },
  { title: 'Use Cases', to: '/use-cases' },
  { title: page.value?.label || page.value?.title || '', disabled: true },
])

useSeoMeta(page.value.seo || {})
useContentPageSchema(page, {
  breadcrumbs: [
    { title: 'Home', to: '/' },
    { title: 'Use Cases', to: '/use-cases' },
  ],
})
</script>

<template>
  <PageContainer v-if="page">
    <LazyPageTitle
      v-if="page.showTitle"
      :overline="page.overline"
      :title="page.title"
      :description="page.description"
      :align="page.align || 'center'"
    />

    <PageBody>
      <PageBreadcrumbs :breadcrumbs />

      <PageContentStyles>
        <ContentRenderer :value="page" />
      </PageContentStyles>

      <PageSection
        v-if="relatedUseCases.length"
        title="More Use Cases"
        description="See how other builders and teams put Nuxtify to work."
      >
        <PageGrid>
          <v-col
            v-for="item in relatedUseCases"
            :key="item.path"
            cols="12"
            sm="6"
            md="4"
          >
            <PageCardSimple
              :to="item.path"
              :title="item.label || item.title"
              :description="item.description"
              button-text="Explore"
            />
          </v-col>
        </PageGrid>
      </PageSection>
    </PageBody>
  </PageContainer>
</template>
