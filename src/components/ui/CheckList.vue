<script setup>
import { CircleCheck } from 'lucide-vue-next'

defineProps({
  items: { type: Array, required: true },   // tableau de strings
  tone: { type: String, default: 'default' }, // default | light (sur fond rouge)
  columns: { type: Number, default: 1 },    // 1 | 2
})
</script>

<template>
  <ul class="grid gap-x-6 gap-y-2" :class="columns === 2 ? 'sm:grid-cols-2' : 'grid-cols-1'">
    <li
      v-for="item in items"
      :key="item"
      class="flex items-start gap-2 text-sm"
      :class="tone === 'light' ? 'text-white/90' : 'text-ink/80'"
    >
      <CircleCheck
        :size="16"
        class="mt-0.5 shrink-0"
        :class="tone === 'light' ? 'text-gold' : 'text-olive'"
      />
      <span>{{ item }}</span>
    </li>
  </ul>
</template>