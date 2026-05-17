<script setup>
import { computed, ref } from 'vue'
import EventCard from '../components/EventCard.vue'
import { useEvents } from '../composables/useEvents'

const { events } = useEvents()
const search = ref('')

const filteredEvents = computed(() => {
  const query = search.value.trim().toLowerCase()

  if (!query) {
    return events.value
  }

  return events.value.filter((event) =>
    [event.title, event.category, event.location].some((part) =>
      part.toLowerCase().includes(query),
    ),
  )
})
</script>

<template>
  <section class="hero panel">
    <div class="hero__content">
      <span class="badge">Vue 3 + Composition API + Router</span>
      <h1 class="title">Застосунок для реєстрації на події</h1>
      <p class="subtitle">
        Переглядайте список подій, відкривайте деталі, реєструйтеся онлайн та перевіряйте
        оптимістичне оновлення інтерфейсу із збереженням у localStorage.
      </p>
    </div>

    <div class="hero__stats">
      <div>
        <strong>{{ events.length }}</strong>
        <span>подій у списку</span>
      </div>
      <div>
        <strong>{{ events.reduce((sum, event) => sum + event.registrationsCount, 0) }}</strong>
        <span>загальних реєстрацій</span>
      </div>
    </div>
  </section>

  <section class="toolbar">
    <div class="field toolbar__search">
      <label for="search">Пошук подій</label>
      <input id="search" v-model="search" type="search" placeholder="Vue, Львів, Frontend..." />
    </div>
  </section>

  <section class="grid">
    <EventCard v-for="event in filteredEvents" :key="event.id" :event="event" />
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(260px, 0.8fr);
  gap: 1.5rem;
  padding: 1.75rem;
  margin-top: 0.5rem;
}

.hero__content,
.hero__stats,
.hero__stats div {
  display: grid;
}

.hero__content {
  gap: 1rem;
}

.hero__stats {
  gap: 1rem;
}

.hero__stats div {
  gap: 0.2rem;
  align-content: center;
  padding: 1.2rem;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.65);
}

.hero__stats strong {
  font-size: 2rem;
}

.hero__stats span {
  color: var(--text-muted);
}

.toolbar {
  margin: 1.5rem 0;
}

.toolbar__search {
  max-width: 28rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 320px));
  justify-content: center;
  gap: 1rem;
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
