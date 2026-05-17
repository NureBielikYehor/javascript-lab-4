<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import RegistrationList from '../components/RegistrationList.vue'
import { useEvents } from '../composables/useEvents'
import { useRegistrations } from '../composables/useRegistrations'

const route = useRoute()
const { getEventById } = useEvents()
const { getRegistrationsForEvent } = useRegistrations()

const event = computed(() => getEventById(route.params.id))
const registrations = computed(() =>
  event.value ? getRegistrationsForEvent(event.value.id) : [],
)
</script>

<template>
  <section v-if="event" class="details-layout">
    <article class="panel details">
      <div class="details__head">
        <div>
          <span class="badge">{{ event.category }}</span>
          <h1>{{ event.title }}</h1>
        </div>
        <span :class="['details__availability', event.isSoldOut ? 'soldout' : 'open']">
          {{ event.isSoldOut ? 'Реєстрацію закрито' : `${event.seatsLeft} місць доступно` }}
        </span>
      </div>

      <p class="details__lead">{{ event.description }}</p>

      <div class="details__info">
        <div>
          <small>Дата та час</small>
          <strong>{{ event.date }} о {{ event.time }}</strong>
        </div>
        <div>
          <small>Місце проведення</small>
          <strong>{{ event.location }}</strong>
        </div>
        <div>
          <small>Учасники</small>
          <strong>{{ registrations.length }} / {{ event.seats }}</strong>
        </div>
      </div>

      <div class="details__actions">
        <RouterLink class="button-secondary" to="/">Назад до списку</RouterLink>
        <RouterLink class="button" :to="{ name: 'event-registration', params: { id: event.id } }">
          Перейти до реєстрації
        </RouterLink>
      </div>
    </article>

    <RegistrationList :registrations="registrations" />
  </section>

  <section v-else class="panel missing">
    <h1>Подію не знайдено</h1>
    <RouterLink class="button" to="/">Повернутися до списку</RouterLink>
  </section>
</template>

<style scoped>
.details-layout {
  display: grid;
  gap: 1rem;
}

.details,
.missing {
  padding: 1.7rem;
}

.details {
  display: grid;
  gap: 1.2rem;
}

.details__head,
.details__actions {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

h1,
.details__lead,
small,
strong {
  margin: 0;
}

h1 {
  margin-top: 0.75rem;
  font-size: clamp(2rem, 3vw, 3rem);
}

.details__lead {
  color: var(--text-muted);
  max-width: 70ch;
}

.details__info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.details__info div {
  display: grid;
  gap: 0.3rem;
  padding: 1rem;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.7);
}

small {
  color: var(--text-muted);
}

.details__availability {
  border-radius: 999px;
  padding: 0.45rem 0.85rem;
}

.open {
  background: var(--success-soft);
  color: var(--success);
}

.soldout {
  background: var(--danger-soft);
  color: var(--danger);
}

.missing {
  display: grid;
  gap: 1rem;
  justify-items: start;
}
</style>
