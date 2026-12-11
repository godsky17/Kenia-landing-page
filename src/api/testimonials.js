import { http, USE_MOCK, delay } from './http'
import { testimonials } from './mocks/testimonials'

export async function fetchTestimonials() {
  if (USE_MOCK) { await delay(); return testimonials }
  const res = await http('/testimonials')
  return res.data            // si vous utilisez les API Resources Laravel
}