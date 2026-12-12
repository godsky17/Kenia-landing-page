<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight, Send } from 'lucide-vue-next'
import PageHero from '@/components/layout/PageHero.vue'
import SectionHeader from '@/components/layout/SectionHeader.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import InfoCard from '@/components/blocks/InfoCard.vue'
import TestimonialCard from '@/components/blocks/TestimonialCard.vue'
import QuoteStepper from '@/components/features/quote/QuoteStepper.vue'
import EstimateSidebar from '@/components/features/quote/EstimateSidebar.vue'
import StepMission from '@/components/features/quote/steps/StepMission.vue'
import StepVolume from '@/components/features/quote/steps/StepVolume.vue'
import StepOptions from '@/components/features/quote/steps/StepOptions.vue'
import StepBrief from '@/components/features/quote/steps/StepBrief.vue'
import { useAsync } from '@/composables/useAsync'
import { fetchQuotePricing, submitSimulatorRequest } from '@/api/quote'
import { useSimulatorStore } from '@/stores/simulator'
import { useQuoteStore } from '@/stores/quote'
import { computeQuote } from '@/utils/quote'
import { resolveIcon } from '@/utils/icons'
import { steps, contractIncludes, sidebarTestimonial, guarantees } from '@/content/quote'

const store = useSimulatorStore()
const quoteStore = useQuoteStore()
const router = useRouter()
const { data: pricing, loading, error } = useAsync(fetchQuotePricing)

const quote = computed(() => (pricing.value ? computeQuote(pricing.value, store) : null))
const extras = computed(() => quote.value?.mission?.extras ?? 'priced')
const isLast = computed(() => store.step === steps.length - 1)
const needsPlatform = computed(() => store.step === 1 && extras.value !== 'none' && store.platforms.length === 0)

const panel = ref(null)
watch(() => store.step, () => panel.value?.scrollIntoView({ behavior: 'smooth', block: 'start' }))

const submitting = ref(false)
const submitError = ref('')

async function onSubmit() {
  if (needsPlatform.value) return
  if (!isLast.value) return store.next()

  submitting.value = true
  submitError.value = ''
  try {
    quoteStore.submission = await submitSimulatorRequest(store.payload)
    router.push({ name: 'confirmation' })
  } catch {
    submitError.value = "L'envoi a échoué. Réessayez ou contactez-nous par WhatsApp."
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <PageHero align="center" title="Configurez votre accompagnement sur-mesure.">
    Obtenez une estimation claire et transparente en moins de 3 minutes, parfaitement calibrée selon
    vos ambitions de visibilité et de conversion.
  </PageHero>

  <section class="container-page pb-16">
    <QuoteStepper :steps="steps" :current="store.step" :max-step="store.maxStep" @select="store.goTo" />

    <p v-if="loading" class="mt-8 animate-pulse text-center text-muted">Chargement du simulateur…</p>
    <p v-else-if="error" class="mt-8 text-center text-primary">Le simulateur est momentanément indisponible.</p>

    <div v-else-if="pricing && quote" class="mt-6 grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
      <form ref="panel" class="card scroll-mt-24 md:p-8" @submit.prevent="onSubmit">
        <div class="flex items-center justify-between gap-3">
          <p class="eyebrow">Étape {{ store.step + 1 }} sur {{ steps.length }}</p>
          <p class="text-xs font-semibold text-muted">Recommandation personnalisée</p>
        </div>
        <h2 class="mt-2 text-2xl md:text-3xl">{{ steps[store.step].title }}</h2>
        <p class="mt-2 text-sm text-muted">{{ steps[store.step].subtitle }}</p>

        <div class="mt-6">
          <StepMission v-if="store.step === 0" :missions="pricing.missions" />
          <StepVolume v-else-if="store.step === 1" :pricing="pricing" :extras="extras" />
          <StepOptions v-else-if="store.step === 2" :pricing="pricing" :extras="extras" />
          <StepBrief v-else :pricing="pricing" />
        </div>

        <p v-if="needsPlatform" class="mt-4 text-sm text-primary" role="alert">
          Sélectionnez au moins une plateforme pour continuer.
        </p>
        <p v-if="submitError" class="mt-4 text-sm text-primary" role="alert">{{ submitError }}</p>

              <div class="mt-8 flex items-center justify-between gap-3">
                    <BaseButton v-if="isLast" key="submit" type="submit" :disabled="submitting">
                        <template #icon-left>
                            <Send :size="16" />
                        </template>
                        {{ submitting ? 'Envoi en cours…' : 'Recevoir mon devis officiel (24h)' }}
                    </BaseButton>

                    <BaseButton v-else key="next" type="submit" :disabled="needsPlatform">
                        Poursuivre vers l'étape {{ store.step + 2 }}
                        <template #icon-right>
                            <ArrowRight :size="16" />
                        </template>
                    </BaseButton>
      
        </div>
      </form>

      <aside class="space-y-4 lg:sticky lg:top-24">
        <EstimateSidebar
          :total="quote.total"
          :unit="quote.unit"
          :lines="quote.lines"
          :note="quote.note"
          :included="contractIncludes"
        />
        <TestimonialCard variant="compact" v-bind="sidebarTestimonial" />
      </aside>
    </div>
  </section>

  <section class="bg-blush py-16">
    <div class="container-page">
      <SectionHeader align="center" title="Une collaboration transparente et cadrée" />
      <div class="grid gap-5 md:grid-cols-3">
        <InfoCard
          v-for="g in guarantees"
          :key="g.title"
          surface="white"
          :icon="resolveIcon(g.icon)"
          :title="g.title"
          :text="g.text"
        />
      </div>
    </div>
  </section>
</template>