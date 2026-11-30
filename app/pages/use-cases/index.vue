<script setup lang="ts">
const { data: useCases } = await useAsyncData('use-cases-index', () => {
  return usePublicCollection('useCases').order('title', 'ASC').all()
})

const title = 'Use Cases'
const description = 'See how developers, founders, agencies, and teams use Nuxtify to launch fast, SEO-ready websites and products.'

useSeoMeta({
  title: 'Use Cases - Who Nuxtify Is Built For',
  description,
})

useContentPageSchema(
  { title, path: '/use-cases' },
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
          v-for="item in useCases"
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

      <PageCta
        title="Ready to Ship Faster?"
        description="Start with the open-source Nuxtify modules and customize only what you need."
        variant="tonal"
        :links="[
          {
            text: 'Get Started',
            href: 'https://github.com/nuxtify-dev/cms',
            appendIcon: 'mdi-arrow-right',
            size: 'large',
          },
          {
            text: 'Explore Modules',
            to: '/modules',
            variant: 'text',
            appendIcon: 'mdi-chevron-right',
            size: 'large',
          },
        ]"
      />
    </PageBody>
  </PageContainer>
</template>
