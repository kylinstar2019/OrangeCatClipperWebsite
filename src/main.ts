import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import zh from './locales/zh'
import en from './locales/en'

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

// 从 localStorage 读取用户语言偏好，默认中文
const savedLocale = localStorage.getItem('locale') || 'zh'

const i18n = createI18n({
  legacy: false,
  locale: savedLocale,
  fallbackLocale: 'zh',
  messages: { zh, en }
})

// 监听路由变化更新 HTML lang 属性
router.afterEach(() => {
  document.documentElement.lang = i18n.global.locale.value === 'zh' ? 'zh-CN' : 'en'
})

// 初始化 HTML lang 属性
document.documentElement.lang = savedLocale === 'zh' ? 'zh-CN' : 'en'

createApp(App).use(router).use(i18n).mount('#app')
