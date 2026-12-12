<script setup>
import { computed } from 'vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import IconBadge from '@/components/ui/IconBadge.vue'
import { formatPrice } from '@/utils/format'
import { resolveIcon } from '@/utils/icons'

const model = defineModel()
const props = defineProps({
  mission: { type: Object, required: true },
  name: { type: String, default: 'mission' },
})
const selected = computed(() => model.value === props.mission.id)
</script>

<template>
  <label
    class="flex cursor-pointer flex-col rounded-2xl p-5 transition has-focus-visible:ring-2 has-focus-visible:ring-primary/40"
    :class="selected ? 'on-dark bg-primary text-white' : 'bg-blush hover:bg-sand/70'"
  >
    <input v-model="model" type="radio" :name="name" :value="mission.id" class="sr-only" />

    <div class="flex items-start justify-between gap-3">
      <IconBadge :icon="resolveIcon(mission.icon)" :tone="selected ? 'white' : 'red'" />
      <BaseBadge v-if="mission.badge" :tone="selected ? 'white' : mission.badgeTone">{{ mission.badge }}</BaseBadge>
    </div>

    <h3 class="mt-4 text-xl">{{ mission.title }}</h3>
    <p class="mt-2 text-sm" :class="selected ? 'text-white/85' : 'text-muted'">{{ mission.description }}</p>

    <div
      class="mt-auto flex items-end justify-between gap-3 border-t pt-4"
      :class="selected ? 'border-white/25' : 'border-ink/10'"
    >
      <span class="text-xs" :class="selected ? 'text-white/80' : 'text-muted'">{{ mission.priceLabel }}</span>
      <span class="whitespace-nowrap text-right font-display font-bold" :class="selected ? 'text-gold' : 'text-primary'">
        {{ formatPrice(mission.price) }} FCFA
        <span class="text-xs font-medium">/{{ mission.unit }}</span>
      </span>
    </div>
  </label>
</template>