<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, default: '' },
  points: { type: Array, required: true }, // [{ label, sub, value: 0-100 }]
})

const W = 300
const H = 120
const PAD = 10

const coords = computed(() =>
  props.points.map((p, i) => ({
    x: props.points.length === 1 ? W / 2 : PAD + (i * (W - PAD * 2)) / (props.points.length - 1),
    y: H - PAD - (Math.min(100, Math.max(0, p.value)) / 100) * (H - PAD * 2),
  })),
)
const line = computed(() => coords.value.map((c, i) => `${i ? 'L' : 'M'}${c.x},${c.y}`).join(' '))
const area = computed(() => {
  const first = coords.value[0]
  const last = coords.value[coords.value.length - 1]
  return `${line.value} L${last.x},${H} L${first.x},${H} Z`
})
</script>

<template>
  <div class="rounded-2xl bg-blush p-5">
    <p class="eyebrow text-[10px]">{{ title }}</p>
    <svg
      :viewBox="`0 0 ${W} ${H}`"
      class="mt-4 h-auto w-full"
      role="img"
      :aria-label="`${title} : ${points.map((p) => `${p.label} ${p.sub}`).join(', ')}`"
    >
      <path :d="area" class="fill-primary/10" />
      <path :d="line" class="fill-none stroke-primary" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <circle v-for="(c, i) in coords" :key="i" :cx="c.x" :cy="c.y" r="4" class="fill-white stroke-primary" stroke-width="2" />
    </svg>
    <div class="mt-3 flex justify-between gap-2 text-[11px] text-muted">
      <p v-for="(p, i) in points" :key="p.label" :class="i === points.length - 1 ? 'text-right' : i ? 'text-center' : ''">
        <strong class="block font-semibold text-ink">{{ p.label }}</strong>({{ p.sub }})
      </p>
    </div>
  </div>
</template>