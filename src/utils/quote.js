/**
 * mission.extras : 'priced'   → plateformes, volume et options facturés en plus
 *                  'included' → tout est inclus dans le prix de la mission
 *                  'none'     → forfait conseil, pas de volumes ni d'options
 */
export function computeQuote(pricing, state) {
  const mission = pricing.missions.find((m) => m.id === state.mission)
  if (!mission) return { mission: null, total: 0, unit: 'mois', lines: [], note: '' }

  const lines = [{ key: 'mission', label: mission.title, amount: mission.price }]
  let total = mission.price

  if (mission.extras !== 'none') {
    const priced = mission.extras === 'priced'
    const count = state.platforms.length
    const platformCost = priced
      ? Math.max(0, count - pricing.includedPlatforms) * pricing.extraPlatformPrice
      : 0
    const volume = pricing.volumes.find((v) => v.id === state.volume)
    const volumeCost = priced ? (volume?.price ?? 0) : 0

    total += platformCost + volumeCost
    lines.push({
      key: 'platforms',
      label: `${count} plateforme${count > 1 ? 's' : ''} active${count > 1 ? 's' : ''}`,
      amount: platformCost,
    })
    if (volume) lines.push({ key: 'volume', label: volume.summary, amount: volumeCost })
  }

  const addons = mission.extras === 'priced'
    ? pricing.addons.filter((a) => state.addons.includes(a.id))
    : []
  for (const a of addons) {
    total += a.price
    lines.push({ key: `addon-${a.id}`, label: a.title, amount: a.price })
  }

  const note = addons.length
    ? ''
    : { priced: 'Aucune option additionnelle cochée',
        included: 'Plateformes, volumes et options inclus dans le pack',
        none: 'Volumes et options définis lors du cadrage' }[mission.extras]

  return { mission, total, unit: mission.unit, lines, note }
}