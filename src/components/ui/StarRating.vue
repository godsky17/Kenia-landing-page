<script setup>
import { Star } from 'lucide-vue-next'

defineProps({
  value: { type: Number, default: 5 },
  size: { type: Number, default: 16 },
})
</script>

<template>
  <div class="flex gap-0.5 text-olive" role="img" :aria-label="`${value} étoiles sur 5`">
    <Star v-for="n in 5" :key="n" :size="size" :class="n <= value ? 'fill-current' : 'opacity-30'" />
  </div>
</template>