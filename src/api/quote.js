import { http, USE_MOCK, delay } from './http'
import { quoteOptions } from './mocks/quoteOptions'
import { quotePricing } from './mocks/quotePricing'
import { buildSimulatorSubmission, buildInlineSubmission } from './mocks/buildSubmission'

/* ── Mini-simulateur (Accueil) ── */
export async function fetchQuoteOptions() {
  if (USE_MOCK) { await delay(); return quoteOptions }
  const res = await http('/quote-options')
  return res.data
}

export async function submitQuoteRequest(payload) {
  if (USE_MOCK) { await delay(600); return buildInlineSubmission(payload) }
  const res = await http('/quotes', { method: 'POST', body: { ...payload, source: 'inline' } })
  return res.data
}

/* ── Simulateur (4 étapes) ── */
export async function fetchQuotePricing() {
  if (USE_MOCK) { await delay(); return quotePricing }
  const res = await http('/quote-pricing')
  return res.data
}

export async function submitSimulatorRequest(payload) {
  if (USE_MOCK) { await delay(600); return buildSimulatorSubmission(payload) }
  const res = await http('/quotes', { method: 'POST', body: { ...payload, source: 'simulator' } })
  return res.data
}