<script setup>
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import BaseTextarea from '@/components/ui/BaseTextarea.vue'
import SelectableCard from '@/components/ui/SelectableCard.vue'
import { useSimulatorStore } from '@/stores/simulator'

defineProps({ pricing: { type: Object, required: true } })
const store = useSimulatorStore()
</script>

<template>
  <div class="space-y-6">
    <div class="grid gap-4 sm:grid-cols-2">
      <BaseInput v-model="store.brief.name" label="Votre nom & prénom" placeholder="Ex: Marc Agbossou" autocomplete="name" required />
      <BaseInput v-model="store.brief.company" label="Marque / entreprise" placeholder="Ex: Maison Bénin & Co" autocomplete="organization" required />
      <BaseSelect v-model="store.brief.sector" label="Secteur d'activité" required>
        <option value="" disabled>Sélectionnez votre secteur</option>
        <option v-for="s in pricing.sectors" :key="s.id" :value="s.id">{{ s.label }}</option>
      </BaseSelect>
      <BaseInput v-model="store.brief.whatsapp" label="Numéro WhatsApp (avec indicatif)" type="tel" placeholder="Ex: +229 01 62 35 69 17" autocomplete="tel" required />
      <div class="sm:col-span-2">
        <BaseInput v-model="store.brief.email" label="Adresse email" type="email" placeholder="Ex: contact@entreprise.bj" autocomplete="email" required />
      </div>
    </div>

    <fieldset>
      <legend class="mb-3 font-display text-base font-bold text-primary">Durée d'engagement envisagée</legend>
      <div class="grid gap-3 sm:grid-cols-3">
        <SelectableCard
          v-for="d in pricing.durations"
          :key="d.id"
          v-model="store.brief.duration"
          type="radio"
          name="duration"
          :value="d.id"
          :title="d.label"
          :description="d.description"
        />
      </div>
    </fieldset>

    <BaseTextarea
      v-model="store.brief.message"
      label="Un mot sur votre projet (facultatif)"
      placeholder="Objectifs, contraintes, dates clés…"
    />
  </div>
</template>