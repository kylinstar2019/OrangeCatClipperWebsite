<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <div class="logo">
            <span class="logo-icon">🐱</span>
            <span class="logo-text">{{ $t('nav.home') === 'Home' ? 'Orange Cat' : '橘猫剪藏' }}</span>
          </div>
          <p class="footer-desc">
            {{ $t('footer.desc') }}
          </p>
        </div>
        
        <div class="footer-links">
          <div class="footer-col">
            <h4>{{ $t('footer.product') }}</h4>
            <a href="#features">{{ $t('footer.productF') }}</a>
            <a href="#download">{{ $t('footer.productD') }}</a>
            <a href="#roadmap">{{ $t('footer.productR') }}</a>
          </div>
          <div class="footer-col">
            <h4>{{ $t('footer.support') }}</h4>
            <RouterLink to="/privacy">{{ $t('footer.supportP') }}</RouterLink>
            <RouterLink to="/terms">{{ $t('footer.supportT') }}</RouterLink>
            <a href="https://www.yuque.com/yuque/yuque-browser-extension/welcome" target="_blank">{{ $t('footer.supportH') }}</a>
          </div>
          <div class="footer-col">
            <h4>{{ $t('footer.contact') }}</h4>
            <a href="https://www.yuque.com/feedbacks/new" target="_blank">{{ $t('footer.contactF') }}</a>
            <a href="mailto:support@yuque.com">{{ $t('footer.contactE') }}</a>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>{{ $t('footer.copyright') }}</p>
        <p class="footer-powered">{{ $t('footer.powered') }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--dark);
  color: white;
  padding: 60px 0 24px;
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 60px;
  margin-bottom: 48px;
}

.footer-brand .logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.footer-brand .logo-icon {
  font-size: 32px;
}

.footer-brand .logo-text {
  font-size: 24px;
  font-weight: 700;
  color: white;
}

.footer-desc {
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.8;
  max-width: 280px;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.footer-col h4 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
  color: white;
}

.footer-col a {
  display: block;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  margin-bottom: 12px;
  transition: color 0.3s;
}

.footer-col a:hover {
  color: var(--secondary);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .footer-links {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .footer-bottom {
    flex-direction: column;
    gap: 8px;
    text-align: center;
  }
}
</style>
