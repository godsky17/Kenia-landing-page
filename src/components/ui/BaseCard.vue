<script setup>
defineProps({
  variant: { type: String, default: 'white' }, // white | soft | red
  as: { type: String, default: 'div' },
})
const variants = { white: 'card', soft: 'card-soft', red: 'card-red' }
</script>

<template>
  <component :is="as" :class="variants[variant]">
    <slot />
  </component>
</template>