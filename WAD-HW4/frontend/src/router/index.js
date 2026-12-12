import { createRouter, createWebHashHistory } from 'vue-router'
import { api } from '../api'
import HomeView from '../views/HomeView.vue'
import SignupView from '../views/SignupView.vue'
import LoginView from '../views/LoginView.vue'
import AddPostView from '../views/AddPostView.vue'
import PostView from '../views/PostView.vue'
import ContactsView from '../views/ContactsView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView, meta: { auth: true } },
    { path: '/add', component: AddPostView, meta: { auth: true } },
    { path: '/post/:id', component: PostView, meta: { auth: true } },
    { path: '/login', component: LoginView },
    { path: '/signup', component: SignupView },
    { path: '/contacts', component: ContactsView },
  ],
})

// Protected pages: ask the server whether the JWT is valid
router.beforeEach(async (to) => {
  if (!to.meta.auth) return true
  try {
    await api('/auth/authenticate')
    return true
  } catch {
    return '/login'
  }
})

export default router