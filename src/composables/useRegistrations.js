import { computed, ref } from 'vue'
import { useLocalStorage } from './useLocalStorage'
import { useEvents } from './useEvents'

const registrations = useLocalStorage('lab4-registrations', [])
const toast = ref({
  visible: false,
  type: 'success',
  title: '',
  message: '',
})

let toastTimerId = null

const showToast = (type, title, message) => {
  toast.value = {
    visible: true,
    type,
    title,
    message,
  }

  clearTimeout(toastTimerId)
  toastTimerId = setTimeout(() => {
    toast.value.visible = false
  }, 3200)
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export function useRegistrations() {
  const { updateRegistrationsCount, syncRegistrationsCount } = useEvents()

  const registrationsByEvent = computed(() => {
    return registrations.value.reduce((accumulator, registration) => {
      if (!accumulator[registration.eventId]) {
        accumulator[registration.eventId] = []
      }

      accumulator[registration.eventId].push(registration)
      return accumulator
    }, {})
  })

  const getRegistrationsForEvent = (eventId) => {
    return registrationsByEvent.value[eventId] ?? []
  }

  const simulateServerRegistration = async (payload) => {
    await wait(1200)

    if (payload.email.toLowerCase().includes('fail')) {
      throw new Error('Сервер відхилив реєстрацію. Спробуйте іншу адресу без "fail".')
    }

    return {
      ...payload,
      persistedAt: new Date().toISOString(),
    }
  }

  const registerForEvent = async (payload) => {
    const optimisticRecord = {
      id: crypto.randomUUID(),
      eventId: payload.eventId,
      name: payload.name.trim(),
      email: payload.email.trim(),
      note: payload.note.trim(),
      createdAt: new Date().toISOString(),
      status: 'pending',
    }

    registrations.value.unshift(optimisticRecord)
    updateRegistrationsCount(payload.eventId, 1)
    showToast('info', 'Опрацьовується реєстрація', 'Запис додано в інтерфейс до відповіді сервера.')

    try {
      const savedRecord = await simulateServerRegistration(optimisticRecord)
      const targetIndex = registrations.value.findIndex(
        (registration) => registration.id === optimisticRecord.id,
      )

      if (targetIndex !== -1) {
        registrations.value[targetIndex] = {
          ...savedRecord,
          status: 'confirmed',
        }
      }

      const confirmedCount = registrations.value.filter(
        (registration) => registration.eventId === payload.eventId,
      ).length

      syncRegistrationsCount(payload.eventId, confirmedCount)
      showToast('success', 'Реєстрація завершена', 'Користувача успішно додано до списку.')

      return { ok: true, record: savedRecord }
    } catch (error) {
      registrations.value = registrations.value.filter(
        (registration) => registration.id !== optimisticRecord.id,
      )
      updateRegistrationsCount(payload.eventId, -1)
      showToast('error', 'Помилка реєстрації', error.message)

      return { ok: false, error: error.message }
    }
  }

  return {
    registrations,
    registrationsByEvent,
    getRegistrationsForEvent,
    registerForEvent,
    toast,
  }
}
