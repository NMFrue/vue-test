import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
 
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/kurse/:id',
      name: 'course-detail',
      // Lazy Loading: die Seite wird erst beim Aufruf geladen
      component: () => import('@/views/CourseDetailView.vue'),
    },
    {
      path: '/kurse/:id/teilnehmer/hinzufuegen',
      name: 'course-add-participant',
      component: () => import('@/views/AddTeilnehmerView.vue'),
    },
  ],
})
 
export default router
 