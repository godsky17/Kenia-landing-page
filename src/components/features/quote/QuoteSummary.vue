<script setup>
import { computed } from 'vue'
import { Clock, Lock } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import QuoteMeta from './QuoteMeta.vue'
import QuoteLineItem from './QuoteLineItem.vue'
import PriceBanner from './PriceBanner.vue'
import { formatDateTime } from '@/utils/format'

const props = defineProps({ submission: { type: Object, required: true } })
const emit = defineEmits(['print'])

const meta = computed(() => {
  const s = props.submission
  return [
    { label: 'Organisation / Marque', value: s.organization },
    { label: "Secteur d'activité", value: s.sector },
    { label: 'Date de dépôt', value: formatDateTime(s.submittedAt) },
    { label: 'Consultante référente', value: s.consultant, highlight: true },
  ].filter((i) => i.value)
})

const priceLabel = computed(() =>
  props.submission.unit === 'mois' ? 'Investissement mensuel estimatif' : 'Investissement estimatif',
)
const priceNote = computed(() => {
  const s = props.submission
  if (!s.total) return 'Votre proposition chiffrée détaillée vous sera transmise sous 24h.'
  return s.commitment
    ? `Tarif prévisionnel ajusté lors du brief stratégique (engagement ${s.commitment})`
    : 'Tarif prévisionnel ajusté lors du brief stratégique'
})
</script>

<template>
  <BaseCard class="md:p-8">
    <header class="flex flex-wrap items-start justify-between gap-4">
      <div class="flex items-center gap-3">
        <span class="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-white">KH</span>
        <div>
          <h2 class="text-xl md:text-2xl">Synthèse d'Engagement Stratégique</h2>
          <p class="eyebrow text-[10px] text-muted">Kénia Hounmenou Studio • Cotonou / International</p>
        </div>
      </div>
      <div class="sm:text-right">
        <p class="eyebrow text-[10px]">Statut document</p>
        <BaseBadge tone="gold" class="mt-1">En cours de validation finale</BaseBadge>
      </div>
    </header>

    <QuoteMeta class="mt-6" :items="meta" />

    <p class="eyebrow mb-3 mt-8">Architecture de la prestation</p>
    <ul class="space-y-2">
      <QuoteLineItem
        v-for="(l, i) in submission.lines"
        :key="l.title"
        :icon="l.icon"
        :title="l.title"
        :description="l.description"
        :value="l.value"
        :value-tone="i === 0 ? 'primary' : 'muted'"
      />
    </ul>

    <PriceBanner
      class="mt-6"
      :label="priceLabel"
      :total="submission.total"
      :unit="submission.unit"
      :note="priceNote"
      @print="emit('print')"
    />

    <div class="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-2 text-xs text-muted">
      <span class="inline-flex items-center gap-1.5"><Lock :size="14" /> Devis certifié sous engagement de confidentialité stricte.</span>
      <span class="inline-flex items-center gap-1.5"><Clock :size="14" /> Offre tarifaire garantie 30 jours à compter de ce jour.</span>
    </div>
  </BaseCard>
</template>