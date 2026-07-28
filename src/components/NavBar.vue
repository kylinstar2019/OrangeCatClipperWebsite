<template>
  <nav class="navbar">
    <div class="container nav-container">
      <RouterLink to="/" class="logo">
        <span class="logo-icon">🐱</span>
        <span class="logo-text">{{ $t('nav.home') === 'Home' ? 'Orange Cat' : '橘猫剪藏' }}</span>
      </RouterLink>
      
      <div class="nav-links" :class="{ active: mobileMenuOpen }">
        <RouterLink to="/" class="nav-link">{{ $t('nav.home') }}</RouterLink>
        <RouterLink to="/privacy" class="nav-link">{{ $t('nav.privacy') }}</RouterLink>
        <RouterLink to="/terms" class="nav-link">{{ $t('nav.terms') }}</RouterLink>
        
        <!-- 语言切换器 -->
        <div class="lang-switcher">
          <button 
            class="lang-btn" 
            :class="{ active: currentLocale === 'zh' }"
            @click="switchLocale('zh')"
          >
            中
          </button>
          <span class="lang-divider">/</span>
          <button 
            class="lang-btn" 
            :class="{ active: currentLocale === 'en' }"
            @click="switchLocale('en')"
          >
            EN
          </button>
        </div>
        
        <a href="#download" class="btn btn-primary nav-btn" @click.prevent="scrollToDownload">
          {{ $t('nav.download') }}
        </a>
      </div>
      
      <button class="mobile-menu-btn" @click="mobileMenuOpen = !mobileMenuOpen">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const mobileMenuOpen = ref(false)
const { locale } = useI18n()

const currentLocale = computed(() => locale.value)

const switchLocale = (lang: 'zh' | 'en') => {
  locale.value = lang
  localStorage.setItem('locale', lang)
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  mobileMenuOpen.value = false
}

const scrollToDownload = () => {
  const element = document.getElementById('download')
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
  mobileMenuOpen.value = false
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 251, 247, 0.95);
  backdrop-filter: blur(10px);
  z-index: 1000;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.logo-icon {
  font-size: 32px;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  color: var(--dark);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-link {
  text-decoration: none;
  color: var(--gray);
  font-weight: 500;
  transition: color 0.3s;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--primary);
}

.nav-btn {
  padding: 10px 20px;
  font-size: 14px;
}

/* 语言切换器 */
.lang-switcher {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border: 1px solid #e5e5e5;
  border-radius: 20px;
  background: white;
}

.lang-btn {
  background: none;
  border: none;
  font-size: 13px;
  font-weight: 600;
  color: var(--gray);
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 12px;
  transition: all 0.2s;
}

.lang-btn:hover {
  color: var(--primary);
}

.lang-btn.active {
  color: white;
  background: var(--primary);
}

.lang-divider {
  color: #e5e5e5;
  font-size: 12px;
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
}

.mobile-menu-btn span {
  width: 24px;
  height: 2px;
  background: var(--dark);
  transition: all 0.3s;
}

@media (max-width: 768px) {
  .nav-links {
    position: fixed;
    top: 72px;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 24px;
    gap: 16px;
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  }
  
  .nav-links.active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }
  
  .mobile-menu-btn {
    display: flex;
  }
}
</style>
