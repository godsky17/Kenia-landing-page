<script setup>
import BaseCard from '@/components/ui/BaseCard.vue'
import BeforeAfter from './BeforeAfter.vue'
import EngagementChart from './EngagementChart.vue'

defineProps({ data: { type: Object, required: true } })
</script>

<template>
  <BaseCard class="md:p-10">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <h2 class="max-w-2xl text-2xl md:text-4xl">{{ data.title }}</h2>
      <p class="text-sm text-muted">
        Période d'accélération :
        <strong class="block font-display text-lg text-primary">{{ data.period }}</strong>
      </p>
    </div>

    <div class="mt-8 grid items-center gap-6 lg:grid-cols-[1.6fr_1fr]">
      <BeforeAfter :before="data.before" :after="data.after" />
      <EngagementChart :title="data.chart.title" :points="data.chart.points" />
    </div>
  </BaseCard>
</template>