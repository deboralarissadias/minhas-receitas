import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { auth } from '@/services/firebase'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/Home.vue'),
  },
  {
    path: '/receita/:id',
    name: 'recipe-detail',
    component: () => import('@/pages/RecipeDetail.vue'),
  },
  {
    path: '/admin',
    name: 'admin-login',
    component: () => import('@/pages/AdminLogin.vue'),
  },
  {
    path: '/admin/dashboard',
    name: 'admin-dashboard',
    component: () => import('@/pages/AdminDashboard.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin/nova',
    name: 'admin-new-recipe',
    component: () => import('@/pages/AdminRecipeForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/admin/editar/:id',
    name: 'admin-edit-recipe',
    component: () => import('@/pages/AdminRecipeForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/politica-de-privacidade',
    name: 'privacy-policy',
    component: () => import('@/pages/PrivacyPolicy.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, _from, next) => {
  if (to.meta.requiresAuth) {
    await auth.authStateReady()
    const user = auth.currentUser
    if (user) {
      next()
    } else {
      next({ name: 'admin-login' })
    }
  } else {
    next()
  }
})

export default router
