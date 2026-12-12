<script setup>
import BaseCard from '@/components/ui/BaseCard.vue'
import MediaThumb from './MediaThumb.vue'
import MetricsRow from './MetricsRow.vue'
import InsightNote from './InsightNote.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <BaseCard class="md:p-8">
    <h3 class="text-2xl md:text-3xl">{{ project.title }}</h3>
    <p class="mt-3 max-w-xl text-sm text-muted">{{ project.description }}</p>

    <div class="mt-6 grid items-end gap-6 md:grid-cols-[13rem_1fr]">
      <MediaThumb
        class="mx-auto w-full max-w-[13rem]"
        ratio="portrait"
        play
        :src="project.media.src"
        :alt="project.media.alt"
        :video-url="project.media.videoUrl"
      >
        <template #caption>
          <span>{{ project.media.hook }}</span>
          <span>{{ project.media.views }}</span>
        </template>
      </MediaThumb>

      <div class="space-y-3">
        <MetricsRow :metrics="project.metrics" />
        <InsightNote v-bind="project.insight" />
      </div>
    </div>
  </BaseCard>
</template>