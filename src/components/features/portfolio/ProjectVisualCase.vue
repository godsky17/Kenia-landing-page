<script setup>
import BaseCard from '@/components/ui/BaseCard.vue'
import MediaThumb from './MediaThumb.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <BaseCard class="flex h-full flex-col md:p-8">
    <h3 class="text-2xl">{{ project.title }}</h3>
    <p class="mt-2 text-sm text-muted">{{ project.description }}</p>

    <MediaThumb class="mt-6" :src="project.media.src" :alt="project.media.alt">
      <template #caption><span>{{ project.media.caption }}</span></template>
    </MediaThumb>

    <div class="mt-auto">
      <div class="mt-5 flex items-center justify-between gap-3 border-t border-sand pt-4 text-sm">
        <span class="text-muted">{{ project.footer.label }}</span>
        <span class="font-display font-bold text-primary">{{ project.footer.value }}</span>
      </div>
    </div>
  </BaseCard>
</template>