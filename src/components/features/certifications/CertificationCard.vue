<script setup>
import { Medal, BadgeCheck, ShieldCheck } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import CheckList from '@/components/ui/CheckList.vue'
import AttestationBox from './AttestationBox.vue'

defineProps({
  certification: { type: Object, required: true },
  badgeTone: { type: String, default: 'red' },
  buttonVariant: { type: String, default: 'primary' },
})
</script>

<template>
  <BaseCard class="flex h-full flex-col md:p-8">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <BaseBadge :tone="badgeTone"><Medal :size="12" /> Certification officielle {{ certification.number }}</BaseBadge>
      <span class="inline-flex items-center gap-1 rounded-full bg-sand px-3 py-1 text-[11px] font-semibold text-muted">
        <ShieldCheck :size="12" class="text-olive" /> ID : {{ certification.code }}
      </span>
    </div>

    <h3 class="mt-5 text-2xl">{{ certification.title }}</h3>
    <p class="eyebrow mt-1 text-[11px]">{{ certification.subtitle }}</p>
    <p class="mt-3 text-sm text-muted">{{ certification.description }}</p>

    <AttestationBox class="mt-5" v-bind="certification.attestation" />
    <CheckList class="mt-5" :items="certification.highlights" :columns="certification.columns ?? 1" />

    <div class="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
      <BaseButton
        :variant="buttonVariant"
        :href="certification.attestationUrl ?? '#'"
        :class="{ 'w-full': !certification.protocol }"
      >
        <template #icon-left><BadgeCheck :size="16" /></template>
        Visualiser l'attestation officielle
      </BaseButton>
      <span v-if="certification.protocol" class="text-xs italic text-muted">{{ certification.protocol }}</span>
    </div>
  </BaseCard>
</template>