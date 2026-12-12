<script setup>
import { Check } from 'lucide-vue-next'

defineProps({
  steps: { type: Array, required: true },   // [{ id, short }]
  current: { type: Number, required: true },
  maxStep: { type: Number, required: true },
})
const emit = defineEmits(['select'])
</script>

<template>
  <nav aria-label="Étapes du simulateur" class="rounded-2xl bg-white p-2 shadow-card">
    <ol class="grid grid-cols-2 gap-2 lg:grid-cols-4">
      <li v-for="(s, i) in steps" :key="s.id">
        <button
          type="button"
          :disabled="i > maxStep"
          :aria-current="i === current ? 'step' : undefined"
          class="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition disabled:cursor-not-allowed disabled:opacity-60 md:px-4"
          :class="i === current ? 'bg-primary text-white' : 'bg-blush hover:bg-sand'"
          @click="emit('select', i)"
        >
          <span
            class="inline-flex size-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold"
            :class="i === current ? 'bg-olive text-white' : 'bg-sand text-ink/70'"
          >
            <Check v-if="i < current" :size="16" />
            <template v-else>{{ String(i + 1).padStart(2, '0') }}</template>
          </span>
          <span class="min-w-0">
            <span class="block text-[10px] font-bold uppercase tracking-widest" :class="i === current ? 'text-white/80' : 'text-muted'">
              Étape {{ String(i + 1).padStart(2, '0') }}
            </span>
            <span class="block truncate text-sm font-semibold">{{ s.short }}</span>
          </span>
        </button>
      </li>
    </ol>
  </nav>
</template>