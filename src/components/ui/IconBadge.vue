<script setup>
defineProps({
  icon: { type: [Object, Function], required: true },
  tone: { type: String, default: 'red' }, // red | blush | olive | gold | white
  size: { type: String, default: 'md' }, // sm | md | lg
  circle: { type: Boolean, default: false },
})
const tones = {
  red: 'bg-primary text-white',
  blush: 'bg-primary/10 text-primary',
  olive: 'bg-olive text-white',
  gold: 'bg-gold/60 text-olive',
  white: 'bg-white/15 text-white',
}
const sizes = { sm: 'size-8', md: 'size-10', lg: 'size-12' }
const iconSizes = { sm: 16, md: 20, lg: 24 }
</script>

<template>
  <span
    class="inline-flex shrink-0 items-center justify-center"
    :class="[tones[tone], sizes[size], circle ? 'rounded-full' : 'rounded-xl']"
  >
    <component :is="icon" :size="iconSizes[size]" />
  </span>
</template>