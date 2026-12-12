<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Lock, Send } from 'lucide-vue-next'
import BaseBadge from '@/components/ui/BaseBadge.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import SelectableCard from '@/components/ui/SelectableCard.vue'
import QuoteFieldset from './QuoteFieldset.vue'
import { useQuoteStore } from '@/stores/quote'
import { useAsync } from '@/composables/useAsync'
import { fetchQuoteOptions, submitQuoteRequest } from '@/api/quote'

const store = useQuoteStore()
const router = useRouter()
const { data: options, loading, error } = useAsync(fetchQuoteOptions)

const submitting = ref(false)
const submitError = ref('')

async function onSubmit() {
  submitting.value = true
  submitError.value = ''
  try {
    store.submission = await submitQuoteRequest(store.payload)
    router.push({ name: 'confirmation' })
  } catch {
    submitError.value = "L'envoi a échoué. Réessayez ou contactez-nous par WhatsApp."
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <p v-if="loading" class="animate-pulse text-muted">Chargement du simulateur…</p>
  <p v-else-if="error" class="text-primary">Le simulateur est momentanément indisponible.</p>

  <div v-else-if="options" class="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
    <div class="space-y-8">
      <QuoteFieldset step="1" title="Vos objectifs principaux">
        <div class="grid gap-3 sm:grid-cols-2">
          <SelectableCard
            v-for="o in options.objectives"
            :key="o.id"
            v-model="store.objectives"
            :value="o.id"
            :title="o.title"
            :description="o.description"
          />
        </div>
      </QuoteFieldset>

      <QuoteFieldset step="2" title="Plateformes à animer">
        <div class="flex flex-wrap gap-2">
          <BaseChip
            v-for="p in options.platforms"
            :key="p.id"
            tone="blush"
            :active="store.platforms.includes(p.id)"
            @click="store.togglePlatform(p.id)"
          >
            {{ p.label }}
          </BaseChip>
        </div>
      </QuoteFieldset>

      <QuoteFieldset step="3" title="Intensité & fréquence de diffusion">
        <div class="grid gap-3 sm:grid-cols-3">
          <SelectableCard
            v-for="i in options.intensities"
            :key="i.id"
            v-model="store.intensity"
            type="radio"
            name="intensity"
            :value="i.id"
            :title="i.title"
            :description="i.description"
          />
        </div>
      </QuoteFieldset>
    </div>

    <form class="self-start rounded-2xl bg-blush p-6" @submit.prevent="onSubmit">
      <div class="flex items-center justify-between">
        <h3 class="text-lg">Estimation indicative</h3>
        <BaseBadge tone="gold">Mensuel</BaseBadge>
      </div>

      <div class="mt-5 space-y-4">
        <BaseInput v-model="store.contact.name" label="Votre nom & prénom" placeholder="Ex: Marc Agbossou" autocomplete="name" required />
        <BaseInput v-model="store.contact.company" label="Nom de votre marque / entreprise" placeholder="Ex: Maison Bénin & Co" autocomplete="organization" />
        <BaseInput v-model="store.contact.whatsapp" label="Numéro WhatsApp (avec indicatif)" type="tel" placeholder="Ex: +229 01 62 35 69 17" autocomplete="tel" required />
        <BaseInput v-model="store.contact.email" label="Adresse email" type="email" placeholder="Ex: contact@entreprise.bj" autocomplete="email" required />
      </div>

      <BaseButton type="submit" class="mt-5 w-full" :disabled="submitting">
        <template #icon-left><Send :size="16" /></template>
        {{ submitting ? 'Envoi en cours…' : 'Recevoir le devis officiel (24h)' }}
      </BaseButton>
      <p v-if="submitError" class="mt-3 text-sm text-primary" role="alert">{{ submitError }}</p>

      <div class="mt-4 flex items-center justify-between text-[11px] text-muted">
        <span class="inline-flex items-center gap-1"><Lock :size="12" /> Confidentialité garantie</span>
        <span>Sans engagement direct</span>
      </div>
    </form>
  </div>
</template>