<script setup>
import { Phone, ShieldCheck, Smartphone } from 'lucide-vue-next'
import CheckList from '@/components/ui/CheckList.vue'
import { formatFcfa, formatPrice } from '@/utils/format'
import { contact } from '@/config/contact'

defineProps({
  total: { type: Number, required: true },
  unit: { type: String, default: 'mois' },
  lines: { type: Array, default: () => [] }, // [{ key, label, amount }]
  note: { type: String, default: '' },
  included: { type: Array, default: () => [] },
})
const phoneIcons = { MTN: Phone, CELTIIS: Smartphone }
</script>

<template>
  <div class="rounded-2xl border-t-4 border-wine bg-blush p-6">
    <p class="eyebrow text-[10px]">Estimation en temps réel</p>

    <p class="mt-5 text-xs uppercase tracking-wide text-muted">
      {{ unit === 'mois' ? 'Montant mensuel estimé' : 'Montant estimé' }}
    </p>
    <p class="mt-1 whitespace-nowrap font-display text-4xl font-bold text-primary" aria-live="polite">
      {{ formatPrice(total) }}
      <span class="text-lg">FCFA</span>
      <span class="text-sm font-medium text-muted">/ {{ unit }}</span>
    </p>

    <ul class="mt-5 space-y-2 border-t border-ink/10 pt-4 text-sm">
      <li v-for="l in lines" :key="l.key" class="flex items-start justify-between gap-3">
        <span :class="l.key === 'mission' ? 'font-medium text-ink' : 'text-muted'">{{ l.label }}</span>
        <span class="shrink-0 whitespace-nowrap font-semibold" :class="l.amount ? 'text-ink' : 'text-primary'">
          {{ l.amount ? (l.key === 'mission' ? '' : '+ ') + formatFcfa(l.amount) : 'Inclus' }}
        </span>
      </li>
    </ul>
    <p v-if="note" class="mt-3 text-xs italic text-muted">{{ note }}</p>

    <div class="mt-5 rounded-xl bg-white p-4">
      <p class="mb-3 inline-flex items-center gap-2 text-sm font-bold text-primary">
        <ShieldCheck :size="16" /> Inclus dans chaque contrat :
      </p>
      <CheckList :items="included" />
    </div>

    <div class="on-dark mt-4 rounded-xl bg-primary p-4 text-white">
      <p class="text-[10px] font-bold uppercase tracking-widest text-gold">Une question immédiate ?</p>
      <p class="mt-1 text-xs text-white/85">Appelez directement la direction opérationnelle :</p>
      <div class="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold">
        <a v-for="p in contact.phones" :key="p.operator" :href="`tel:${p.tel}`" class="inline-flex items-center gap-1.5">
          <component :is="phoneIcons[p.operator] ?? Phone" :size="14" /> {{ p.operator }} : {{ p.number }}
        </a>
      </div>
    </div>
  </div>
</template>