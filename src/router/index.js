import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DetailView from '../views/DetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Inicial',
      component: HomeView,
    },
    {
      path: '/pokemon/:id',
      name: 'DetalhesPokemon',
      component: DetailView,
    },
  ],
})

export default router
