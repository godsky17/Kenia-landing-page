<script setup>
import { computed } from 'vue'

const props = defineProps({
  active: { type: Boolean, default: false },
  tone: { type: String, default: 'white' }, // white | blush (fond de la pastille inactive)
})
const classes = computed(() => {
  if (props.active) return 'bg-primary text-white'
  return props.tone === 'blush' ? 'bg-blush text-ink hover:bg-sand' : 'bg-white text-ink hover:bg-blush'
})
</script>

<template>
  <button
    type="button"
    class="inline-flex cursor-pointer items-center rounded-full px-4 py-2 text-sm font-medium transition"
    :class="classes"
    :aria-pressed="active"
  >
    <slot />
  </button>
</template>