<script setup lang="ts">
withDefaults(defineProps<{
  to: string
  title: string
  packageName: string
  description?: string
  icon?: string
  badge?: string
  badgeColor?: string
  buttonText?: string
}>(), {
  description: '',
  icon: undefined,
  badge: undefined,
  badgeColor: 'secondary',
  buttonText: 'Explore',
})
</script>

<template>
  <v-card
    :to
    hover
    link
    class="rounded-xl pa-4 fill-height d-flex flex-column"
  >
    <div class="d-flex flex-wrap align-center ga-2 px-4 pt-2 pb-1">
      <v-chip
        size="small"
        variant="tonal"
        :prepend-icon="icon"
        class="font-weight-medium"
      >
        <code>{{ packageName }}</code>
      </v-chip>

      <v-chip
        v-if="badge"
        size="small"
        variant="tonal"
        :color="badgeColor"
        class="font-weight-medium"
      >
        {{ badge }}
      </v-chip>
    </div>

    <v-card-title class="text-h5 font-weight-bold text-primary text-wrap">
      {{ title }}
    </v-card-title>

    <v-card-text
      v-if="description"
      class="text-body-1 text-medium-emphasis mt-1"
    >
      {{ description }}
    </v-card-text>

    <v-card-actions class="mt-auto px-4 pb-2">
      <span class="d-inline-flex align-center ga-1 text-button font-weight-medium text-secondary">
        {{ buttonText }}
        <v-icon
          icon="mdi-arrow-right"
          size="small"
        />
      </span>
    </v-card-actions>
  </v-card>
</template>
