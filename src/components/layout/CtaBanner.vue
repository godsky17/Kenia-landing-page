<script setup>
defineProps({
  title: { type: String, required: true },
  text: { type: String, default: '' },
})
</script>

<template>
  <section class="on-dark container-page my-16">
    <div class="relative overflow-hidden rounded-3xl bg-brand p-8 text-white md:p-14">
      <span class="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-white/5" />
      <div class="relative grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 class="text-3xl md:text-5xl">{{ title }}</h2>
          <p v-if="text" class="mt-4 max-w-xl text-white/85">{{ text }}</p>
          <div v-if="$slots.default" class="mt-6"><slot /></div>
        </div>
        <div v-if="$slots.actions" class="flex flex-col gap-3">
          <slot name="actions" />
        </div>
      </div>
    </div>
  </section>
</template>