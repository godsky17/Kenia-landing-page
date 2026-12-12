import { http, USE_MOCK, delay } from './http'
import { portfolio } from './mocks/portfolio'

export async function fetchPortfolio() {
  if (USE_MOCK) { await delay(); return portfolio }
  const res = await http('/portfolio')
  return res.data
}