import { quotePricing as pricing } from './quotePricing'
import { quoteOptions } from './quoteOptions'
import { computeQuote } from '@/utils/quote'

const find = (list, id) => list.find((x) => x.id === id)
const CONSULTANT = 'Kénia Hounmenou (Direction)'

function makeReference() {
  const d = new Date()
  return `0001/${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}/KHCOM`
}

/* Simulateur (4 étapes) */
export function buildSimulatorSubmission(payload) {
  const q = computeQuote(pricing, payload)
  const platforms = payload.platforms.map((id) => find(pricing.platforms, id)?.label).filter(Boolean)
  const volume = find(pricing.volumes, payload.volume)
  const duration = find(pricing.durations, payload.brief.duration)
  const sector = find(pricing.sectors, payload.brief.sector)

  const lines = [
    { icon: 'shield', title: `Formule : ${q.mission.title}`, description: q.mission.description, value: 'Validé' },
  ]
  if (q.mission.extras !== 'none') {
    lines.push(
      { icon: 'calendar', title: 'Volume de diffusion', description: volume?.description ?? '', value: volume?.cadence ?? '' },
      { icon: 'share', title: 'Écosystème déployé', description: platforms.join(', '),
        value: platforms.length > 1 ? 'Cross-plateformes' : 'Mono-plateforme' },
    )
  }
  if (q.mission.extras === 'priced') {
    for (const id of payload.addons) {
      const a = find(pricing.addons, id)
      if (a) lines.push({ icon: 'video', title: a.title, description: a.description, value: a.tag })
    }
  }

  return {
    reference: makeReference(),
    submittedAt: new Date().toISOString(),
    source: 'simulator',
    organization: payload.brief.company || payload.brief.name,
    sector: sector?.label ?? '',
    consultant: CONSULTANT,
    commitment: duration?.label ?? null,
    lines,
    total: q.total,
    unit: q.unit,
  }
}

/* Mini-simulateur (Accueil) : pas de prix, le devis est chiffré sous 24h */
export function buildInlineSubmission(payload) {
  const objectives = payload.objectives.map((id) => find(quoteOptions.objectives, id)?.title).filter(Boolean)
  const platforms = payload.platforms.map((id) => find(quoteOptions.platforms, id)?.label).filter(Boolean)
  const intensity = find(quoteOptions.intensities, payload.intensity)

  const lines = [
    { icon: 'shield', title: 'Objectifs retenus',
      description: objectives.join(', ') || 'À définir lors du cadrage', value: 'Validé' },
  ]
  if (platforms.length) {
    lines.push({ icon: 'share', title: 'Écosystème déployé', description: platforms.join(', '),
      value: platforms.length > 1 ? 'Cross-plateformes' : 'Mono-plateforme' })
  }
  if (intensity) {
    lines.push({ icon: 'calendar', title: `Intensité : ${intensity.title}`, description: intensity.description, value: 'Diffusion' })
  }

  return {
    reference: makeReference(),
    submittedAt: new Date().toISOString(),
    source: 'inline',
    organization: payload.contact.company || payload.contact.name,
    sector: '',
    consultant: CONSULTANT,
    commitment: null,
    lines,
    total: null, // null = « proposition sur mesure »
    unit: 'mois',
  }
}