<script setup>
import { Info } from 'lucide-vue-next'
import SelectableCard from '@/components/ui/SelectableCard.vue'
import { useSimulatorStore } from '@/stores/simulator'
import { formatFcfa } from '@/utils/format'

defineProps({
  pricing: { type: Object, required: true },
  extras: { type: String, required: true },
})
const store = useSimulatorStore()
</script>

<template>
  <div v-if="extras !== 'priced'" class="flex gap-3 rounded-xl bg-blush p-4 text-sm text-muted">
    <Info :size="18" class="mt-0.5 shrink-0 text-primary" />
    <span v-if="extras === 'included'">Le Pack Élite inclut déjà le tournage, les campagnes Meta Ads et le reporting hebdomadaire.</span>
    <span v-else>Les options seront définies avec vous lors de l'appel de cadrage.</span>
  </div>

  <fieldset v-else>
    <legend class="sr-only">Options additionnelles</legend>
    <div class="grid gap-3 sm:grid-cols-2">
      <SelectableCard
        v-for="a in pricing.addons"
        :key="a.id"
        v-model="store.addons"
        :value="a.id"
        :title="a.title"
        :description="a.description"
      >
        <template #extra>+ {{ formatFcfa(a.price) }} / mois</template>
      </SelectableCard>
    </div>
  </fieldset>
</template>