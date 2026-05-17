<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import RegistrationForm from '../components/RegistrationForm.vue'
import RegistrationList from '../components/RegistrationList.vue'
import { useEvents } from '../composables/useEvents'
import { useRegistrations } from '../composables/useRegistrations'

const route = useRoute()
const { getEventById } = useEvents()
const { getRegistrationsForEvent, registerForEvent } = useRegistrations()

const event = computed(() => getEventById(route.params.id))
const registrations = computed(() =>
  event.value ? getRegistrationsForEvent(event.value.id) : [],
)
</script>

<template>
  <section v-if="event" class="registration-layout">
    <article class="panel event-summary">
      <span class="badge">{{ event.category }}</span>
      <h1>{{ event.title }}</h1>
      <p>{{ event.shortDescription }}</p>

      <div class="event-summary__meta">
        <span>{{ event.date }} о {{ event.time }}</span>
        <span>{{ event.location }}</span>
      </div>

      <div class="event-summary__actions">
        <RouterLink class="button-ghost" :to="{ name: 'event-details', params: { id: event.id } }">
          Деталі події
        </RouterLink>
      </div>
    </article>

    <div class="registration-layout__grid">
      <RegistrationForm :event="event" :submit-registration="registerForEvent" />
      <RegistrationList :registrations="registrations" />
    </div>
  </section>

  <section v-else class="panel missing">
    <h1>Подію не знайдено</h1>
    <RouterLink class="button" to="/">Повернутися до списку</RouterLink>
  </section>
</template>

<style scoped>
.registration-layout,
.event-summary,
.missing {
  display: grid;
  gap: 1rem;
}

.event-summary,
.missing {
  padding: 1.7rem;
}

h1,
p {
  margin: 0;
}

h1 {
  font-size: clamp(2rem, 3vw, 2.8rem);
}

p {
  color: var(--text-muted);
}

.event-summary__meta {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  flex-wrap: wrap;
  color: var(--text-muted);
}

.registration-layout__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 1rem;
  align-items: start;
}

.missing {
  justify-items: start;
}

@media (max-width: 900px) {
  .registration-layout__grid {
    grid-template-columns: 1fr;
  }
}
</style>
