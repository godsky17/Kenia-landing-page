<script setup>
import IconBadge from '@/components/ui/IconBadge.vue'

defineProps({
  value: { type: String, required: true },
  suffix: { type: String, default: '' },
  label: { type: String, required: true },
  caption: { type: String, default: '' },
  icon: { type: [Object, Function], default: undefined },
  variant: { type: String, default: 'card' }, // card | soft | dark
  labelFirst: { type: Boolean, default: false },
})
const surfaces = { card: 'bg-white shadow-card', soft: 'bg-blush', dark: 'bg-black/15' }
const valueColor = { card: 'text-primary', soft: 'text-primary', dark: 'text-white' }
const mutedColor = { card: 'text-muted', soft: 'text-muted', dark: 'text-white/70' }
</script>

<template>
  <div class="rounded-2xl p-5" :class="surfaces[variant]">
    <div v-if="labelFirst || icon" class="flex items-start justify-between gap-3">
      <p v-if="labelFirst" class="eyebrow text-[10px]">{{ label }}</p>
      <IconBadge v-if="icon" :icon="icon" tone="blush" size="sm" circle />
    </div>
    <p class="font-display text-3xl font-bold" :class="[valueColor[variant], labelFirst ? 'mt-4' : '']">
      {{ value }}<span v-if="suffix" class="text-base font-semibold" :class="mutedColor[variant]">{{ suffix }}</span>
    </p>
    <p v-if="!labelFirst" class="mt-1 text-xs" :class="mutedColor[variant]">{{ label }}</p>
    <p v-if="caption" class="mt-1 text-sm" :class="mutedColor[variant]">{{ caption }}</p>
  </div>
</template>