import { createRouter, createWebHistory } from 'vue-router'
import EventsView from '../views/EventsView.vue'
import EventDetailsView from '../views/EventDetailsView.vue'
import RegistrationView from '../views/RegistrationView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'events',
      component: EventsView,
      meta: { keepAlive: true },
    },
    {
      path: '/events/:id',
      name: 'event-details',
      component: EventDetailsView,
      props: true,
    },
    {
      path: '/events/:id/register',
      name: 'event-registration',
      component: RegistrationView,
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
    },
  ],
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  },
})

export default router
