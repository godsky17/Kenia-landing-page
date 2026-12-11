<script setup>
defineProps({
  tone: { type: String, default: 'gold' }, // gold | red | solid | soft | white
})
const tones = {
  gold: 'bg-gold/60 text-olive',
  red: 'bg-primary/10 text-primary',
  solid: 'bg-primary text-white',
  soft: 'bg-sand text-olive',
  white: 'bg-white text-olive',
}
</script>

<template>
  <span
    class="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide"
    :class="tones[tone]"
  >
    <slot />
  </span>
</template>