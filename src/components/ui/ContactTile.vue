<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
import IconBadge from './IconBadge.vue'

defineProps({
  icon: { type: [Object, Function], required: true },
  label: { type: String, default: '' },
  value: { type: String, required: true },
  href: { type: String, default: undefined },
})
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href"
    class="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
  >
    <IconBadge :icon="icon" tone="gold" size="lg" />
    <span class="min-w-0 flex-1">
      <span class="block text-[10px] font-bold uppercase tracking-widest text-gold">{{ label }}</span>
      <span class="block truncate font-display text-lg font-bold text-white">{{ value }}</span>
    </span>
    <ArrowUpRight :size="18" class="shrink-0 text-white/70" />
  </component>
</template>