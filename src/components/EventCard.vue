<script setup>
defineProps({
  event: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="card panel">
    <div class="card__top">
      <span class="badge">{{ event.category }}</span>
      <span :class="['availability', event.isSoldOut ? 'availability--soldout' : 'availability--open']">
        {{ event.isSoldOut ? 'Місць немає' : `Залишилось ${event.seatsLeft}` }}
      </span>
    </div>

    <h3>{{ event.title }}</h3>
    <p>{{ event.shortDescription }}</p>

    <dl class="meta">
      <div>
        <dt>Дата</dt>
        <dd>{{ event.date }} о {{ event.time }}</dd>
      </div>
      <div>
        <dt>Локація</dt>
        <dd>{{ event.location }}</dd>
      </div>
    </dl>

    <div class="card__actions">
      <RouterLink class="button-secondary" :to="{ name: 'event-details', params: { id: event.id } }">
        Деталі
      </RouterLink>
      <RouterLink class="button" :to="{ name: 'event-registration', params: { id: event.id } }">
        Реєстрація
      </RouterLink>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: grid;
  gap: 1.2rem;
  padding: 1.5rem;
}

.card__top,
.card__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  flex-wrap: wrap;
}

h3 {
  margin: 0;
  font-size: 1.35rem;
}

p,
dt,
dd {
  margin: 0;
}

p {
  color: var(--text-muted);
}

.meta {
  display: grid;
  gap: 0.9rem;
}

.meta div {
  display: grid;
  gap: 0.2rem;
}

dt {
  font-size: 0.84rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

dd {
  font-weight: 600;
}

.availability {
  border-radius: 999px;
  padding: 0.35rem 0.8rem;
  font-size: 0.88rem;
}

.availability--open {
  color: var(--success);
  background: var(--success-soft);
}

.availability--soldout {
  color: var(--danger);
  background: var(--danger-soft);
}
</style>
