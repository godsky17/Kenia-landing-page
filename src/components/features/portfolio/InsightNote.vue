<script setup>
import { CircleCheck } from 'lucide-vue-next'

defineProps({
  title: { type: String, required: true },
  text: { type: String, required: true },
})
</script>

<template>
  <div class="rounded-xl bg-blush p-4">
    <p class="inline-flex items-center gap-2 text-sm font-bold text-olive">
      <CircleCheck :size="16" /> {{ title }}
    </p>
    <p class="mt-1.5 text-xs text-muted">{{ text }}</p>
  </div>
</template>