import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

// 导入视图组件
import HomeView from './views/HomeView.vue'
import PrivacyView from './views/PrivacyView.vue'
import TermsView from './views/TermsView.vue'

const router = createRouter({
  history: createWebHistory('/OrangeCatClipperWebsite/'),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/privacy', name: 'privacy', component: PrivacyView },
    { path: '/terms', name: 'terms', component: TermsView }
  ]
})

createApp(App).use(router).mount('#app')
