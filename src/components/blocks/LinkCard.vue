<script setup>
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import IconBadge from '@/components/ui/IconBadge.vue'

defineProps({
  icon: { type: [Object, Function], required: true },
  title: { type: String, required: true },
  text: { type: String, default: '' },
  to: { type: [String, Object], default: undefined },
  href: { type: String, default: undefined },
})
</script>

<template>
  <component
    :is="to ? RouterLink : 'a'"
    :to="to"
    :href="href"
    class="flex items-center gap-4 rounded-2xl bg-gold/25 p-4 transition hover:bg-gold/40"
  >
    <IconBadge :icon="icon" tone="gold" size="lg" />
    <span class="min-w-0 flex-1">
      <span class="block font-display font-bold text-primary">{{ title }}</span>
      <span v-if="text" class="block text-xs text-muted">{{ text }}</span>
    </span>
    <ArrowUpRight :size="18" class="shrink-0 text-primary" />
  </component>
</template>