import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import { splitLocale } from './routeTable'
import { t, setLocale } from './i18n'

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  setLocale(to.meta.locale ?? splitLocale(to.path).code)
})

router.afterEach((to) => {
  if (to.meta.title) document.title = t(to.meta.title)
})

export default router
