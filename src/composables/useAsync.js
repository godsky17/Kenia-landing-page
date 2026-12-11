import { ref } from 'vue'

export function useAsync(fn, { immediate = true } = {}) {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function run(...args) {
    loading.value = true
    error.value = null
    try { data.value = await fn(...args) }
    catch (e) { error.value = e }
    finally { loading.value = false }
  }
  if (immediate) run()
  return { data, loading, error, run }
}