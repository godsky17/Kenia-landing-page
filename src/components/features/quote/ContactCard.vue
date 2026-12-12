<script setup>
import { Clock, MessageCircle, Phone, Smartphone } from 'lucide-vue-next'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { contact } from '@/config/contact'

defineProps({
  title: { type: String, required: true },
  text: { type: String, default: '' },
})
const phoneIcons = { MTN: Phone, CELTIIS: Smartphone }
</script>

<template>
  <BaseCard variant="red" class="md:p-8">
    <h2 class="text-2xl md:text-3xl">{{ title }}</h2>
    <p v-if="text" class="mt-3 text-sm text-white/85">{{ text }}</p>

    <BaseButton variant="gold" class="mt-6 w-full" :href="contact.whatsapp">
      <template #icon-left><MessageCircle :size="16" /></template>
      Échanger sur WhatsApp
    </BaseButton>

    <p class="mt-6 text-[10px] font-bold uppercase tracking-widest text-gold">Lignes d'accompagnement direct</p>
    <div class="mt-3 space-y-2">
      <a
        v-for="p in contact.phones"
        :key="p.operator"
        :href="`tel:${p.tel}`"
        class="flex items-center justify-between gap-3 rounded-xl bg-black/15 px-4 py-3 text-sm transition hover:bg-black/25"
      >
        <span class="inline-flex items-center gap-2">
          <component :is="phoneIcons[p.operator] ?? Phone" :size="16" class="text-gold" /> Réseau {{ p.operator }}
        </span>
        <span class="font-display font-bold text-gold">{{ p.number }}</span>
      </a>
    </div>

    <p class="mt-4 inline-flex items-center gap-2 text-xs text-white/75">
      <Clock :size="14" class="text-gold" /> Permanence : {{ contact.hours }}
    </p>
  </BaseCard>
</template>