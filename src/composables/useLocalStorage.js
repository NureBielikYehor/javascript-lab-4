import { ref, watch } from 'vue'

export function useLocalStorage(key, initialValue) {
  const readValue = () => {
    const storedValue = localStorage.getItem(key)

    if (!storedValue) {
      return structuredClone(initialValue)
    }

    try {
      return JSON.parse(storedValue)
    } catch {
      return structuredClone(initialValue)
    }
  }

  const state = ref(readValue())

  watch(
    state,
    (value) => {
      localStorage.setItem(key, JSON.stringify(value))
    },
    { deep: true },
  )

  return state
}
