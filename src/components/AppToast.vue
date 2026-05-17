<script setup>
defineProps({
  toast: {
    type: Object,
    required: true,
  },
  transitionName: {
    type: String,
    default: 'toast-pop',
  },
})
</script>

<template>
  <Teleport to="body">
    <Transition :name="transitionName">
      <aside v-if="toast.visible" :class="['toast', `toast--${toast.type}`]">
        <strong>{{ toast.title }}</strong>
        <p>{{ toast.message }}</p>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.toast {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  z-index: 60;
  width: min(24rem, calc(100% - 2rem));
  padding: 1rem 1.1rem;
  border-radius: 20px;
  box-shadow: 0 18px 34px rgba(19, 34, 56, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(16px);
}

.toast strong,
.toast p {
  margin: 0;
}

.toast p {
  margin-top: 0.35rem;
}

.toast--success {
  background: rgba(220, 247, 231, 0.96);
  color: var(--success);
}

.toast--error {
  background: rgba(255, 231, 231, 0.96);
  color: var(--danger);
}

.toast--info {
  background: rgba(237, 246, 255, 0.96);
  color: #165f98;
}
</style>
