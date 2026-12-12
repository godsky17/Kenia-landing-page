<script setup>
import { BadgeCheck, Award } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import CheckList from '@/components/ui/CheckList.vue'
import IconBadge from '@/components/ui/IconBadge.vue'

defineProps({ certification: { type: Object, required: true } })
</script>

<template>
  <BaseCard variant="red" class="md:p-10">
    <div class="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <h3 class="text-3xl">{{ certification.title }}</h3>
        <p class="eyebrow mt-1 text-gold">{{ certification.subtitle }}</p>
        <p class="mt-4 text-white/85">{{ certification.description }}</p>
        <CheckList class="mt-5" tone="light" :columns="2" :items="certification.highlights" />
      </div>

      <div class="rounded-2xl border border-white/20 bg-black/10 p-5">
        <div class="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-gold">
          <span>Diplôme agréé</span>
          <span class="inline-flex items-center gap-1"><BadgeCheck :size="14" /> Accréditation garantie</span>
        </div>
        <div class="mt-4 flex items-center gap-3 rounded-xl border border-white/20 bg-black/15 p-3">
          <IconBadge :icon="Award" tone="white" circle />
          <div>
            <p class="font-display font-bold">{{ certification.diploma.title }}</p>
            <p class="text-xs text-white/70">{{ certification.diploma.meta }}</p>
          </div>
        </div>
        <p class="mt-4 text-sm text-white/80">{{ certification.diploma.description }}</p>
        <BaseButton variant="gold" class="mt-5 w-full" :href="certification.attestationUrl ?? '#'">
          <template #icon-left><BadgeCheck :size="16" /></template>
          Visualiser l'attestation officielle
        </BaseButton>
      </div>
    </div>
  </BaseCard>
</template>