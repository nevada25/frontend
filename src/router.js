import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import TestApi from './views/TestApi.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/test', name: 'test', component: TestApi }
  ]
})

export default router
