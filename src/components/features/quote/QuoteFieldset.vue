<script setup>
defineProps({
  step: { type: [String, Number], required: true },
  title: { type: String, required: true },
})
</script>

<template>
  <fieldset>
    <legend class="mb-3 flex items-center gap-2 font-display text-base font-bold text-primary">
      <span class="inline-flex size-6 items-center justify-center rounded-full bg-primary text-xs text-white">
        {{ step }}
      </span>
      {{ title }}
    </legend>
    <slot />
  </fieldset>
</template>