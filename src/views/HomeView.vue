<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">🎉 完全免费使用</div>
          <h1 class="hero-title">
            让网页剪藏<br>
            <span class="highlight">像呼吸一样自然</span>
          </h1>
          <p class="hero-desc">
            橘猫剪藏是一款面向「内容收藏 + 知识管理」场景的浏览器插件。<br>
            从任意网页把文本、图片、整页内容高效沉淀到语雀知识库。
          </p>
          <div class="hero-actions">
            <a href="#download" class="btn btn-primary hero-btn" @click.prevent="scrollToDownload">
              <span>🚀</span>
              免费下载安装
            </a>
            <a href="#features" class="btn btn-secondary hero-btn" @click.prevent="scrollToFeatures">
              了解更多
            </a>
          </div>
          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-num">1秒</span>
              <span class="stat-label">完成剪藏</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">0门槛</span>
              <span class="stat-label">未登录可用</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">免费</span>
              <span class="stat-label">永久使用</span>
            </div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="mockup">
            <div class="mockup-header">
              <span class="dot red"></span>
              <span class="dot yellow"></span>
              <span class="dot green"></span>
            </div>
            <div class="mockup-content">
              <div class="mockup-sidebar">
                <div class="sidebar-title">🐱 橘猫剪藏</div>
                <div class="sidebar-editor">
                  <div class="editor-placeholder">剪藏内容自动保存到这里...</div>
                  <div class="editor-line"></div>
                  <div class="editor-line short"></div>
                  <div class="editor-image"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="features">
      <div class="container">
        <h2 class="section-title">核心功能</h2>
        <p class="section-subtitle">
          橘猫剪藏帮你解决三件事：剪藏、整理、沉淀
        </p>
        
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">✂️</div>
            <h3>选取剪藏</h3>
            <p>网页上框选任意区域，自动识别内容并送入侧边栏编辑器，自动剔除广告、导航，保留正文、图片、代码块</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">📄</div>
            <h3>全文剪藏</h3>
            <p>一键把整个网页的正文清洗后以 Markdown 格式送入编辑器，基于 Readability 风格的内容提取</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🔍</div>
            <h3>OCR 识别</h3>
            <p>截图任意区域，识别其中的中英文文字，结果直接送入编辑器，支持扫描件、PDF 图片段</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">✨</div>
            <h3>划词工具栏</h3>
            <p>在任意网页划取文字，弹出迷你工具栏，支持剪藏和翻译，可自定义触发修饰键</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">💾</div>
            <h3>本地保存</h3>
            <p>未登录也能用，支持保存为 MD / HTML / PDF 格式到本地，零门槛上手</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🏷️</div>
            <h3>标签管理</h3>
            <p>在侧边栏里就地编辑、加标题、加标签、写小记，整理你的知识库</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="how-it-works">
      <div class="container">
        <h2 class="section-title">使用流程</h2>
        <p class="section-subtitle">
          三步完成剪藏，简单高效
        </p>
        
        <div class="steps">
          <div class="step">
            <div class="step-num">1</div>
            <div class="step-content">
              <h3>浏览网页</h3>
              <p>在任意网页发现想要收藏的内容</p>
            </div>
          </div>
          
          <div class="step-arrow">→</div>
          
          <div class="step">
            <div class="step-num">2</div>
            <div class="step-content">
              <h3>触发剪藏</h3>
              <p>点击工具栏图标或划取文字，选择剪藏方式</p>
            </div>
          </div>
          
          <div class="step-arrow">→</div>
          
          <div class="step">
            <div class="step-num">3</div>
            <div class="step-content">
              <h3>保存整理</h3>
              <p>侧边栏自动展开，编辑后保存到语雀或本地</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Download Section -->
    <section id="download" class="download">
      <div class="container">
        <h2 class="section-title">立即下载</h2>
        <p class="section-subtitle">
          支持 Chrome / Edge / 其他 Chromium 内核浏览器
        </p>
        
        <div class="download-cards">
          <div class="download-card">
            <div class="browser-icon">🌐</div>
            <h3>Chrome 商店</h3>
            <p>推荐方式，自动更新</p>
            <a href="#" class="btn btn-primary" @click.prevent="showComingSoon">
              前往安装
            </a>
          </div>
          
          <div class="download-card">
            <div class="browser-icon">🔵</div>
            <h3>Edge 商店</h3>
            <p>微软官方认证</p>
            <a href="#" class="btn btn-primary" @click.prevent="showComingSoon">
              前往安装
            </a>
          </div>
          
          <div class="download-card">
            <div class="browser-icon">📦</div>
            <h3>离线安装包</h3>
            <p>手动安装，适合开发版</p>
            <a href="https://github.com/kylinstar2019/OrangeCatClipperWebsite/releases" target="_blank" class="btn btn-secondary">
              GitHub 下载
            </a>
          </div>
        </div>
        
        <div class="version-info">
          <p>当前版本：<strong>v0.5.9</strong> | 更新日期：2026-07-28</p>
        </div>
      </div>
    </section>

    <!-- Roadmap Section -->
    <section id="roadmap" class="roadmap">
      <div class="container">
        <h2 class="section-title">产品路线图</h2>
        <p class="section-subtitle">
          免费功能持续完善，AI 改写功能即将推出
        </p>
        
        <div class="roadmap-timeline">
          <div class="roadmap-item completed">
            <div class="roadmap-marker">✓</div>
            <div class="roadmap-content">
              <h3>基础剪藏功能</h3>
              <p>选取剪藏、全文剪藏、OCR 识别、划词工具栏</p>
              <span class="roadmap-status">已完成</span>
            </div>
          </div>
          
          <div class="roadmap-item completed">
            <div class="roadmap-marker">✓</div>
            <div class="roadmap-content">
              <h3>本地保存</h3>
              <p>未登录模式下支持 MD / HTML / PDF 格式导出</p>
              <span class="roadmap-status">已完成</span>
            </div>
          </div>
          
          <div class="roadmap-item current">
            <div class="roadmap-marker">●</div>
            <div class="roadmap-content">
              <h3>商店上架</h3>
              <p>Chrome Web Store 和 Edge Add-ons 正式上架</p>
              <span class="roadmap-status current">进行中</span>
            </div>
          </div>
          
          <div class="roadmap-item">
            <div class="roadmap-marker">○</div>
            <div class="roadmap-content">
              <h3>AI 智能改写</h3>
              <p>基于大模型的内容改写、摘要生成、知识图谱</p>
              <span class="roadmap-status">规划中（付费功能）</span>
            </div>
          </div>
        </div>
        
        <div class="pricing-notice">
          <div class="notice-content">
            <h4>💡 关于收费计划</h4>
            <p>
              目前所有功能<strong>完全免费</strong>。未来仅 AI 改写等高级功能会设为付费，
              基础剪藏功能将永久免费。付费前会提前通知用户。
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const scrollToDownload = () => {
  document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })
}

const scrollToFeatures = () => {
  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
}

const showComingSoon = () => {
  alert('商店审核中，即将上线！请先使用离线安装包。')
}
</script>

<style scoped>
/* Hero Section */
.hero {
  padding: 140px 0 80px;
  background: linear-gradient(135deg, var(--light) 0%, var(--secondary) 100%);
  overflow: hidden;
}

.hero .container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero-badge {
  display: inline-block;
  background: var(--primary);
  color: white;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 24px;
}

.hero-title {
  font-size: 52px;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 24px;
  color: var(--dark);
}

.hero-title .highlight {
  color: var(--primary);
}

.hero-desc {
  font-size: 18px;
  color: var(--gray);
  margin-bottom: 32px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 48px;
}

.hero-btn {
  padding: 16px 32px;
  font-size: 18px;
}

.hero-btn span {
  margin-right: 8px;
}

.hero-stats {
  display: flex;
  gap: 40px;
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-num {
  font-size: 28px;
  font-weight: 700;
  color: var(--primary);
}

.stat-label {
  font-size: 14px;
  color: var(--gray);
}

/* Mockup */
.hero-visual {
  display: flex;
  justify-content: center;
}

.mockup {
  width: 400px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.mockup-header {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  background: #f5f5f5;
  border-bottom: 1px solid #e5e5e5;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.dot.red { background: #ff5f57; }
.dot.yellow { background: #ffbd2e; }
.dot.green { background: #28ca41; }

.mockup-content {
  padding: 20px;
}

.sidebar-title {
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--dark);
}

.editor-placeholder {
  color: var(--gray);
  font-size: 14px;
  margin-bottom: 16px;
}

.editor-line {
  height: 12px;
  background: #e5e5e5;
  border-radius: 4px;
  margin-bottom: 10px;
}

.editor-line.short {
  width: 70%;
}

.editor-image {
  height: 100px;
  background: linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 100%);
  border-radius: 8px;
  margin-top: 16px;
}

/* Features Section */
.features {
  padding: 100px 0;
  background: white;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.feature-card {
  padding: 32px;
  border-radius: 16px;
  background: var(--light);
  transition: all 0.3s;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
}

.feature-icon {
  font-size: 40px;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 12px;
  color: var(--dark);
}

.feature-card p {
  color: var(--gray);
  line-height: 1.7;
}

/* How It Works */
.how-it-works {
  padding: 100px 0;
  background: var(--light-gray);
}

.steps {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
}

.step {
  text-align: center;
  max-width: 240px;
}

.step-num {
  width: 64px;
  height: 64px;
  background: var(--primary);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  margin: 0 auto 20px;
}

.step h3 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.step p {
  color: var(--gray);
}

.step-arrow {
  font-size: 32px;
  color: var(--primary);
  font-weight: 300;
}

/* Download Section */
.download {
  padding: 100px 0;
  background: white;
}

.download-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  margin-bottom: 40px;
}

.download-card {
  text-align: center;
  padding: 40px 32px;
  border: 2px solid var(--light-gray);
  border-radius: 16px;
  transition: all 0.3s;
}

.download-card:hover {
  border-color: var(--primary);
  transform: translateY(-4px);
}

.browser-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.download-card h3 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.download-card p {
  color: var(--gray);
  margin-bottom: 24px;
}

.version-info {
  text-align: center;
  color: var(--gray);
  font-size: 14px;
}

/* Roadmap Section */
.roadmap {
  padding: 100px 0;
  background: var(--light);
}

.roadmap-timeline {
  max-width: 800px;
  margin: 0 auto 60px;
}

.roadmap-item {
  display: flex;
  gap: 24px;
  padding: 24px 0;
  border-bottom: 1px solid #e5e5e5;
}

.roadmap-marker {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  flex-shrink: 0;
}

.roadmap-item.completed .roadmap-marker {
  background: #10b981;
  color: white;
}

.roadmap-item.current .roadmap-marker {
  background: var(--primary);
  color: white;
}

.roadmap-item:not(.completed):not(.current) .roadmap-marker {
  background: #e5e5e5;
  color: var(--gray);
}

.roadmap-content {
  flex: 1;
}

.roadmap-content h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 4px;
}

.roadmap-content p {
  color: var(--gray);
  margin-bottom: 8px;
}

.roadmap-status {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  background: #e5e5e5;
  color: var(--gray);
}

.roadmap-status.current {
  background: var(--primary);
  color: white;
}

.pricing-notice {
  max-width: 800px;
  margin: 0 auto;
  padding: 32px;
  background: linear-gradient(135deg, #fff8f5 0%, #fff 100%);
  border: 2px solid var(--secondary);
  border-radius: 16px;
}

.pricing-notice h4 {
  font-size: 18px;
  margin-bottom: 12px;
  color: var(--dark);
}

.pricing-notice p {
  color: var(--gray);
  line-height: 1.8;
}

/* Responsive */
@media (max-width: 1024px) {
  .hero .container {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-visual {
    display: none;
  }
  
  .hero-actions {
    justify-content: center;
  }
  
  .hero-stats {
    justify-content: center;
  }
  
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .download-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 36px;
  }
  
  .features-grid,
  .download-cards {
    grid-template-columns: 1fr;
  }
  
  .steps {
    flex-direction: column;
  }
  
  .step-arrow {
    transform: rotate(90deg);
  }
}
</style>
