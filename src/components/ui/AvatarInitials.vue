<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  src: { type: String, default: '' },
  size: { type: String, default: 'md' }, // sm | md | lg
})
const sizes = { sm: 'size-8 text-xs', md: 'size-10 text-sm', lg: 'size-14 text-base' }
const initials = computed(() =>
  props.name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase(),
)
</script>

<template>
  <img v-if="src" :src="src" :alt="name" class="shrink-0 rounded-full object-cover" :class="sizes[size]" />
  <span
    v-else
    aria-hidden="true"
    class="inline-flex shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary"
    :class="sizes[size]"
  >
    {{ initials }}
  </span>
</template>