<script setup>
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppToast from './components/AppToast.vue'
import { useRegistrations } from './composables/useRegistrations'

const { toast } = useRegistrations()
const transitionName = computed(() => (toast.value.visible ? 'toast-pop' : ''))
</script>

<template>
  <div class="app-shell">
    <div class="app-shell__glow app-shell__glow--left"></div>
    <div class="app-shell__glow app-shell__glow--right"></div>

    <AppHeader />

    <main class="container">
      <RouterView v-slot="{ Component, route }">
        <KeepAlive>
          <component :is="Component" v-if="route.meta.keepAlive" />
        </KeepAlive>
        <component :is="Component" v-if="!route.meta.keepAlive" />
      </RouterView>
    </main>

    <AppToast :toast="toast" :transition-name="transitionName" />
  </div>
</template>
