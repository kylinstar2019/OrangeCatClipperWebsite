<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <div class="logo">
            <span class="logo-icon">🐱</span>
            <span class="logo-text">橘猫剪藏</span>
          </div>
          <p class="footer-desc">
            高效的知识管理浏览器插件，让网页剪藏更简单。
          </p>
        </div>
        
        <div class="footer-links">
          <div class="footer-col">
            <h4>产品</h4>
            <a href="#features">功能介绍</a>
            <a href="#download">下载安装</a>
            <a href="#roadmap">产品路线图</a>
          </div>
          <div class="footer-col">
            <h4>支持</h4>
            <RouterLink to="/privacy">隐私政策</RouterLink>
            <RouterLink to="/terms">使用条款</RouterLink>
            <a href="https://www.yuque.com/yuque/yuque-browser-extension/welcome" target="_blank">帮助文档</a>
          </div>
          <div class="footer-col">
            <h4>联系</h4>
            <a href="https://www.yuque.com/feedbacks/new" target="_blank">问题反馈</a>
            <a href="mailto:support@yuque.com">联系我们</a>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>© 2026 橘猫剪藏. 保留所有权利.</p>
        <p class="footer-powered">基于语雀开放能力构建</p>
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
