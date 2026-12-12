import { http, USE_MOCK, delay } from './http'
import { services } from './mocks/services'

export async function fetchServices() {
  if (USE_MOCK) { await delay(); return services }
  const res = await http('/services')
  return res.data
}