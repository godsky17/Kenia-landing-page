<script setup>
import { Info } from 'lucide-vue-next'
import BaseChip from '@/components/ui/BaseChip.vue'
import SelectableCard from '@/components/ui/SelectableCard.vue'
import { useSimulatorStore } from '@/stores/simulator'
import { formatFcfa } from '@/utils/format'

defineProps({
  pricing: { type: Object, required: true },
  extras: { type: String, required: true }, // priced | included | none
})
const store = useSimulatorStore()
</script>

<template>
  <div v-if="extras === 'none'" class="flex gap-3 rounded-xl bg-blush p-4 text-sm text-muted">
    <Info :size="18" class="mt-0.5 shrink-0 text-primary" />
    Cette mission est un forfait conseil : les plateformes et volumes seront définis avec vous lors de l'appel de cadrage.
  </div>

  <div v-else class="space-y-8">
    <fieldset>
      <legend class="mb-1 font-display text-base font-bold text-primary">Plateformes à animer</legend>
      <p v-if="extras === 'priced'" class="mb-3 text-xs text-muted">
        {{ pricing.includedPlatforms }} plateforme incluse, puis + {{ formatFcfa(pricing.extraPlatformPrice) }} par plateforme supplémentaire.
      </p>
      <div class="flex flex-wrap gap-2">
        <BaseChip
          v-for="p in pricing.platforms"
          :key="p.id"
          tone="blush"
          :active="store.platforms.includes(p.id)"
          @click="store.togglePlatform(p.id)"
        >
          {{ p.label }}
        </BaseChip>
      </div>
    </fieldset>

    <fieldset>
      <legend class="mb-3 font-display text-base font-bold text-primary">Volume de diffusion</legend>
      <div class="grid gap-3 sm:grid-cols-3">
        <SelectableCard
          v-for="v in pricing.volumes"
          :key="v.id"
          v-model="store.volume"
          type="radio"
          name="volume"
          :value="v.id"
          :title="v.title"
          :description="v.description"
        >
          <template #extra>
            {{ extras === 'priced' && v.price ? `+ ${formatFcfa(v.price)} / mois` : 'Inclus' }}
          </template>
        </SelectableCard>
      </div>
    </fieldset>
  </div>
</template>