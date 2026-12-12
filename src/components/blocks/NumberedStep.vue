<script setup>
import IconBadge from '@/components/ui/IconBadge.vue'

defineProps({
  number: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  text: { type: String, default: '' },
  icon: { type: [Object, Function], default: undefined },
  deliverable: { type: String, default: '' },
  deliverableLabel: { type: String, default: 'Rendu' },
  variant: { type: String, default: 'card' }, // card | compact
  tone: { type: String, default: 'red' },     // compact : red | olive
})
</script>

<template>
  <article v-if="variant === 'card'" class="card flex h-full flex-col">
    <div class="flex items-start justify-between">
      <span class="font-display text-4xl font-bold text-amber">{{ number }}</span>
      <IconBadge v-if="icon" :icon="icon" tone="blush" size="sm" />
    </div>
    <h3 class="mt-4 text-xl">{{ title }}</h3>
    <p class="mb-6 mt-2 text-sm text-muted">{{ text }}</p>
    <div v-if="deliverable" class="mt-auto border-t border-sand pt-4">
      <p class="eyebrow text-[10px]">{{ deliverableLabel }}</p>
      <p class="mt-1 text-sm font-semibold">{{ deliverable }}</p>
    </div>
  </article>

  <article v-else class="rounded-2xl bg-blush p-5">
    <span
      class="inline-flex size-10 items-center justify-center rounded-full font-display text-sm font-bold text-white"
      :class="tone === 'olive' ? 'bg-olive' : 'bg-primary'"
    >
      {{ number }}
    </span>
    <h3 class="mt-4 text-lg">{{ title }}</h3>
    <p v-if="subtitle" class="eyebrow mt-1 text-[10px]">{{ subtitle }}</p>
    <p class="mt-3 text-sm text-muted">{{ text }}</p>
  </article>
</template>