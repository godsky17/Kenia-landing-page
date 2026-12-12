<script setup>
import BaseCard from '@/components/ui/BaseCard.vue'
import MediaThumb from './MediaThumb.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <BaseCard class="flex h-full flex-col overflow-hidden p-0">
    <MediaThumb ratio="wide" :rounded="false" :src="project.media.src" :alt="project.media.alt">
      <template #caption><span>{{ project.media.caption }}</span></template>
    </MediaThumb>

    <div class="flex flex-1 flex-col p-6 md:p-8">
      <p class="eyebrow text-[10px]">{{ project.client }}</p>
      <h3 class="mt-2 text-2xl">{{ project.title }}</h3>
      <p class="mt-3 text-sm text-muted">{{ project.description }}</p>
      <p class="mt-auto rounded-xl bg-primary/10 px-4 py-3 text-center text-sm font-semibold text-primary">
        {{ project.footer }}
      </p>
    </div>
  </BaseCard>
</template>