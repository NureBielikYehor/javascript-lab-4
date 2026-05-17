<template>
  <section class="panel not-found">
    <span class="badge">404</span>
    <h1>Сторінку не знайдено</h1>
    <p>Перевірте адресу або поверніться до списку подій.</p>
    <RouterLink class="button" to="/">На головну</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  gap: 1rem;
  justify-items: start;
  padding: 1.8rem;
}

h1,
p {
  margin: 0;
}

p {
  color: var(--text-muted);
}
</style>
