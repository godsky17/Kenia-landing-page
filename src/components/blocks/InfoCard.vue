<script setup>
import { computed } from 'vue'
import IconBadge from '@/components/ui/IconBadge.vue'

const props = defineProps({
  icon: { type: [Object, Function], default: undefined },
  title: { type: String, required: true },
  text: { type: String, default: '' },
  layout: { type: String, default: 'stacked' }, // stacked | inline
  surface: { type: String, default: 'none' },   // none | white | blush
})

const classes = computed(() => {
  const surface = {
    none: '',
    white: 'rounded-xl bg-white shadow-card',
    blush: 'rounded-xl bg-blush',
  }[props.surface]
  const pad = props.surface === 'none' ? '' : props.layout === 'stacked' ? 'p-6' : 'p-4'
  const dir = props.layout === 'inline' ? 'flex items-start gap-3' : 'flex flex-col gap-3'
  return [surface, pad, dir]
})
</script>

<template>
  <div :class="classes">
    <template v-if="icon">
      <IconBadge v-if="layout === 'stacked'" :icon="icon" tone="blush" size="lg" />
      <component :is="icon" v-else :size="18" class="mt-0.5 shrink-0 text-primary" />
    </template>
    <div>
      <h3 :class="layout === 'stacked' ? 'text-xl' : 'text-base'">{{ title }}</h3>
      <p v-if="text" class="mt-1 text-sm text-muted">{{ text }}</p>
    </div>
  </div>
</template>