<script setup>
defineProps({
  registrations: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section class="panel list">
    <div class="list__header">
      <h3>Список зареєстрованих користувачів</h3>
      <span class="badge">{{ registrations.length }} запис(ів)</span>
    </div>

    <p v-if="!registrations.length" class="empty">
      Поки що немає жодної реєстрації для цієї події.
    </p>

    <TransitionGroup v-else name="fade-up" tag="div" class="entries">
      <article v-for="registration in registrations" :key="registration.id" class="entry">
        <div class="entry__main">
          <strong>{{ registration.name }}</strong>
          <a :href="`mailto:${registration.email}`">{{ registration.email }}</a>
        </div>

        <div class="entry__side">
          <span :class="['entry__status', `entry__status--${registration.status}`]">
            {{ registration.status === 'pending' ? 'Очікує' : 'Підтверджено' }}
          </span>
          <small>{{ new Date(registration.createdAt).toLocaleString('uk-UA') }}</small>
        </div>

        <p v-if="registration.note" class="entry__note">
          {{ registration.note }}
        </p>
      </article>
    </TransitionGroup>
  </section>
</template>

<style scoped>
.list {
  padding: 1.5rem;
  display: grid;
  gap: 1rem;
  align-self: start;
}

.list__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

h3,
.empty,
p {
  margin: 0;
}

.entries {
  display: grid;
  gap: 0.9rem;
}

.entry {
  display: grid;
  gap: 0.85rem;
  padding: 1rem 1.1rem;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.84);
  border: 1px solid rgba(19, 34, 56, 0.08);
}

.entry__main,
.entry__side {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.entry__main {
  padding-bottom: 0.1rem;
}

.entry__side {
  padding-top: 0.1rem;
}

.entry__main strong {
  font-size: 1.05rem;
}

.entry__main a,
.entry__note,
.entry__side small,
.empty {
  color: var(--text-muted);
}

.entry__main a,
.entry__side small {
  word-break: break-word;
}

.entry__note {
  line-height: 1.4;
}

.entry__status {
  border-radius: 999px;
  padding: 0.3rem 0.7rem;
  font-size: 0.85rem;
}

.entry__status--pending {
  background: #fff1dc;
  color: var(--warning);
}

.entry__status--confirmed {
  background: var(--success-soft);
  color: var(--success);
}

@media (max-width: 640px) {
  .list {
    padding: 1.1rem;
  }

  .entry {
    padding: 0.95rem;
  }

  .entry__main,
  .entry__side {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
