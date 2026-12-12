<script setup>
import { Printer } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'
import { formatPrice } from '@/utils/format'

defineProps({
  label: { type: String, default: 'Investissement estimatif' },
  total: { type: Number, default: null },
  unit: { type: String, default: 'mois' },
  note: { type: String, default: '' },
})
const emit = defineEmits(['print'])
</script>

<template>
  <div class="on-dark flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-brand p-6 text-white">
    <div>
      <p class="text-[10px] font-bold uppercase tracking-widest text-gold">{{ label }}</p>
      <p v-if="total" class="mt-1 font-display text-4xl font-bold">
        {{ formatPrice(total) }} <span class="text-xl text-gold">FCFA / {{ unit }}</span>
      </p>
      <p v-else class="mt-1 font-display text-3xl font-bold">Proposition sur mesure</p>
      <p v-if="note" class="mt-1 max-w-md text-xs text-white/75">{{ note }}</p>
    </div>
    <BaseButton variant="soft" class="bg-white print:hidden" @click="emit('print')">
      <template #icon-left><Printer :size="16" /></template>
      Imprimer
    </BaseButton>
  </div>
</template>