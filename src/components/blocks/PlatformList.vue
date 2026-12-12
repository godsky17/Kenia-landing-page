<script setup>
import { BadgeCheck, Network } from 'lucide-vue-next'
import { resolveIcon } from '@/utils/icons'

defineProps({
  title: { type: String, default: 'Écosystèmes maîtrisés :' },
  platforms: { type: Array, required: true }, // [{ label, icon }]
  note: { type: String, default: '' },
})
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-2xl bg-blush px-5 py-4">
    <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
      <span class="inline-flex items-center gap-2 text-sm font-semibold text-olive">
        <Network :size="16" /> {{ title }}
      </span>
      <span v-for="p in platforms" :key="p.label" class="inline-flex items-center gap-1.5 text-sm font-medium text-ink/80">
        <component :is="resolveIcon(p.icon)" :size="16" class="text-primary" /> {{ p.label }}
      </span>
    </div>
    <span v-if="note" class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-olive">
      <BadgeCheck :size="14" /> {{ note }}
    </span>
  </div>
</template>