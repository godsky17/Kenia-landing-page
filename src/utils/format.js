const nf = new Intl.NumberFormat('fr-FR')
export const formatPrice = (n) => nf.format(n)
export const formatFcfa = (n) => `${nf.format(n)} FCFA`
export function formatDateTime(iso) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const date = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(d)
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  return `${date} • ${h}h${m}`
}