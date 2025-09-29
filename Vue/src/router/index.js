import { createRouter, createWebHistory } from 'vue-router'
import UserList from '@/pages/UserList.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'User List',
      component: UserList,
    }
  ],
})

export default router
