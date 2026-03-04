import { createRouter, createWebHistory } from 'vue-router'
import WelcomePage from '../views/WelcomePage.vue'
import ShufflePage from '../views/ShufflePage.vue'
import SelectPage from '../views/SelectPage.vue'
import ResultPage from '../views/ResultPage.vue'
import { useTarotStore } from '../stores/tarotStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'welcome',
      component: WelcomePage
    },
    {
      path: '/shuffle',
      name: 'shuffle',
      component: ShufflePage
    },
    {
      path: '/select',
      name: 'select',
      component: SelectPage
    },
    {
      path: '/result',
      name: 'result',
      component: ResultPage
    }
  ]
})

router.beforeEach((to, _from, next) => {
  window.scrollTo(0, 0)
  
  if (to.path === '/') {
    const store = useTarotStore()
    store.resetGame()
  }
  
  next()
})

export default router
