<template>
  <header class="header">
    <div class="container header__inner">
      <RouterLink class="brand" to="/">
        <span class="brand__mark">EF</span>
        <span>
          <strong>EventFlow Lab</strong>
          <small>Лабораторна робота №4</small>
        </span>
      </RouterLink>

      <nav class="nav">
        <RouterLink class="nav__link" to="/">Події</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  padding: 1rem 0;
  background: linear-gradient(180deg, rgba(249, 243, 234, 0.9), rgba(249, 243, 234, 0.55), transparent);
  backdrop-filter: blur(14px);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
}

.brand strong,
.brand small {
  display: block;
}

.brand small {
  color: var(--text-muted);
}

.brand__mark {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 18px;
  color: #fff;
  font-weight: 700;
  background: linear-gradient(135deg, #ec8d4e 0%, #0d8f8a 100%);
  box-shadow: 0 12px 24px rgba(13, 143, 138, 0.16);
}

.nav {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.nav__link {
  padding: 0.75rem 1rem;
  border-radius: 999px;
  font-weight: 600;
}

.nav__link.router-link-exact-active {
  background: rgba(255, 255, 255, 0.86);
  box-shadow: var(--shadow);
}

@media (max-width: 640px) {
  .header__inner {
    gap: 1rem;
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
