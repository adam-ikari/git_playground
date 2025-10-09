import { createRouter, createWebHistory } from 'vue-router'
import AboutComponent from '@/components/AboutComponent.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/about',
      name: 'About',
      component: AboutComponent
    }
  ],
})

export default router
