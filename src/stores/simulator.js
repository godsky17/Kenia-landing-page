import { defineStore } from 'pinia'
import { computed, reactive, ref } from 'vue'

export const useSimulatorStore = defineStore('simulator', () => {
  const step = ref(0)
  const maxStep = ref(0)

  const mission = ref('community')
  const platforms = ref(['instagram'])
  const volume = ref('essential')
  const addons = ref([])
  const brief = reactive({
    name: '', company: '', sector: '', duration: '3', whatsapp: '', email: '', message: '',
  })

  const payload = computed(() => ({
    mission: mission.value,
    platforms: [...platforms.value],
    volume: volume.value,
    addons: [...addons.value],
    brief: { ...brief },
  }))

  function next() {
    if (step.value < 3) {
      step.value++
      maxStep.value = Math.max(maxStep.value, step.value)
    }
  }
  const prev = () => { if (step.value > 0) step.value-- }
  const goTo = (i) => { if (i <= maxStep.value) step.value = i }

  function togglePlatform(id) {
    const i = platforms.value.indexOf(id)
    if (i === -1) platforms.value.push(id)
    else platforms.value.splice(i, 1)
  }

  return { step, maxStep, mission, platforms, volume, addons, brief, payload, next, prev, goTo, togglePlatform }
})