<script setup>
import ProjectVideoCase from './ProjectVideoCase.vue'
import ProjectVisualCase from './ProjectVisualCase.vue'
import ProjectAdsCase from './ProjectAdsCase.vue'
import ProjectCarouselCase from './ProjectCarouselCase.vue'
import ProjectMicroVideoCase from './ProjectMicroVideoCase.vue'

defineProps({ project: { type: Object, required: true } })

const layouts = {
  'video-case': ProjectVideoCase,
  'visual-case': ProjectVisualCase,
  'ads-case': ProjectAdsCase,
  'carousel-case': ProjectCarouselCase,
  'micro-video-case': ProjectMicroVideoCase,
}
const spans = { wide: 'md:col-span-2 lg:col-span-8', normal: 'lg:col-span-4' }
</script>

<template>
  <component
    :is="layouts[project.layout]"
    v-if="layouts[project.layout]"
    :project="project"
    :class="spans[project.size] ?? spans.normal"
  />
</template>