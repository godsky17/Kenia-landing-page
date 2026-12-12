<script setup>
import IconBadge from '@/components/ui/IconBadge.vue'
import { resolveIcon } from '@/utils/icons'

defineProps({
  icon: { type: String, default: 'shield' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  value: { type: String, default: '' },
  valueTone: { type: String, default: 'muted' }, // muted | primary
})
</script>

<template>
  <li class="flex items-center gap-4 rounded-xl bg-cream px-4 py-3">
    <IconBadge :icon="resolveIcon(icon)" tone="blush" circle />
    <div class="min-w-0 flex-1">
      <p class="font-display font-bold text-primary">{{ title }}</p>
      <p v-if="description" class="text-xs text-muted">{{ description }}</p>
    </div>
    <span
      v-if="value"
      class="shrink-0 text-right text-sm font-semibold"
      :class="valueTone === 'primary' ? 'text-primary' : 'text-muted'"
    >
      {{ value }}
    </span>
  </li>
</template>