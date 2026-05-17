import { computed } from 'vue'
import { useLocalStorage } from './useLocalStorage'
import { eventsSeed } from '../data/events'

const events = useLocalStorage('lab4-events', eventsSeed)

export function useEvents() {
  const eventsWithAvailability = computed(() =>
    events.value.map((event) => ({
      ...event,
      seatsLeft: Math.max(0, event.seats - event.registrationsCount),
      isSoldOut: event.registrationsCount >= event.seats,
    })),
  )

  const getEventById = (id) =>
    eventsWithAvailability.value.find((event) => event.id === id) ?? null

  const updateRegistrationsCount = (eventId, delta) => {
    const targetEvent = events.value.find((event) => event.id === eventId)

    if (!targetEvent) {
      return
    }

    targetEvent.registrationsCount = Math.max(
      0,
      Math.min(targetEvent.seats, targetEvent.registrationsCount + delta),
    )
  }

  const syncRegistrationsCount = (eventId, count) => {
    const targetEvent = events.value.find((event) => event.id === eventId)

    if (!targetEvent) {
      return
    }

    targetEvent.registrationsCount = Math.max(0, Math.min(targetEvent.seats, count))
  }

  return {
    events: eventsWithAvailability,
    getEventById,
    updateRegistrationsCount,
    syncRegistrationsCount,
  }
}
