import { createRouter, createWebHistory } from 'vue-router'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'layout',
      component: () => import('../views/LayoutContainer.vue'),
      redirect: '/home',
      children: [
        {
          path: '/home',
          name: 'home',
          component: () => import('../views/HomePage.vue'),
        },
        {
          path: '/news',
          name: 'newspage',
          component: () => import('../views/Newspage.vue'),
        },
        {
          path: '/detail',
          name: 'news',
          component: () => import('@/views/NewsDetail.vue'),
        },
      ],
    },
  ],
})

export default router
