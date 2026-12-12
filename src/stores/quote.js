import { defineStore } from 'pinia'
import { computed, reactive, ref, watch } from 'vue'

const STORAGE_KEY = 'kh:submission'

function loadSubmission() {
  try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) } catch { return null }
}

export const useQuoteStore = defineStore('quote', () => {
  const objectives = ref(['community', 'video'])
  const platforms = ref(['instagram', 'tiktok'])
  const intensity = ref('accelerated')
  const contact = reactive({ name: '', company: '', whatsapp: '', email: '' })
  const submission = ref(loadSubmission()) // réponse de l'API, lue par la page Confirmation

  watch(submission, (v) => {
    try {
      if (v) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(v))
      else sessionStorage.removeItem(STORAGE_KEY)
    } catch { /* stockage indisponible : on ignore */ }
  }, { deep: true })

  const payload = computed(() => ({
    objectives: objectives.value,
    platforms: platforms.value,
    intensity: intensity.value,
    contact: { ...contact },
  }))

  function togglePlatform(id) {
    const i = platforms.value.indexOf(id)
    if (i === -1) platforms.value.push(id)
    else platforms.value.splice(i, 1)
  }

  return { objectives, platforms, intensity, contact, submission, payload, togglePlatform }
})