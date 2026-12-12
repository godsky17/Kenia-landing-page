import { http, USE_MOCK, delay } from './http'
import { certifications } from './mocks/certifications'

export async function fetchCertifications() {
  if (USE_MOCK) { await delay(); return certifications }
  const res = await http('/certifications')
  return res.data
}