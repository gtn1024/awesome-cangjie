import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('./views/Home.vue'),
    },
    {
      path: '/project/:id',
      name: 'project-detail',
      component: () => import('./views/ProjectDetail.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.name === 'project-detail' && to.path === from.path && !savedPosition)
      return false
    return savedPosition || { top: 0 }
  },
})

const app = createApp(App)
app.use(router)
app.mount('#app')
