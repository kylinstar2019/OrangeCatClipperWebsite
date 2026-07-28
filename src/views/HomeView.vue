<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">{{ $t('hero.badge') }}</div>
          <h1 class="hero-title">
            {{ $t('hero.title') }}<br>
            <span class="highlight">{{ $t('hero.titleHighlight') }}</span>
          </h1>
          <p class="hero-desc">
            {{ $t('hero.desc') }}
          </p>
          <div class="hero-actions">
            <a href="#download" class="btn btn-primary hero-btn" @click.prevent="scrollToDownload">
              {{ $t('hero.download') }}
            </a>
            <a href="#features" class="btn btn-secondary hero-btn" @click.prevent="scrollToFeatures">
              {{ $t('hero.learnMore') }}
            </a>
          </div>
          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-num">{{ $t('hero.stat1Num') }}</span>
              <span class="stat-label">{{ $t('hero.stat1Label') }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">{{ $t('hero.stat2Num') }}</span>
              <span class="stat-label">{{ $t('hero.stat2Label') }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-num">{{ $t('hero.stat3Num') }}</span>
              <span class="stat-label">{{ $t('hero.stat3Label') }}</span>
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
                <div class="sidebar-title">{{ $t('hero.mockupTitle') }}</div>
                <div class="sidebar-editor">
                  <div class="editor-placeholder">{{ $t('hero.mockupPlaceholder') }}</div>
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
        <h2 class="section-title">{{ $t('features.title') }}</h2>
        <p class="section-subtitle">
          {{ $t('features.subtitle') }}
        </p>
        
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">✂️</div>
            <h3>{{ $t('features.f1Title') }}</h3>
            <p>{{ $t('features.f1Desc') }}</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">📄</div>
            <h3>{{ $t('features.f2Title') }}</h3>
            <p>{{ $t('features.f2Desc') }}</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🔍</div>
            <h3>{{ $t('features.f3Title') }}</h3>
            <p>{{ $t('features.f3Desc') }}</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">✨</div>
            <h3>{{ $t('features.f4Title') }}</h3>
            <p>{{ $t('features.f4Desc') }}</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">💾</div>
            <h3>{{ $t('features.f5Title') }}</h3>
            <p>{{ $t('features.f5Desc') }}</p>
          </div>
          
          <div class="feature-card">
            <div class="feature-icon">🏷️</div>
            <h3>{{ $t('features.f6Title') }}</h3>
            <p>{{ $t('features.f6Desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="how-it-works">
      <div class="container">
        <h2 class="section-title">{{ $t('steps.title') }}</h2>
        <p class="section-subtitle">
          {{ $t('steps.subtitle') }}
        </p>
        
        <div class="steps">
          <div class="step">
            <div class="step-num">1</div>
            <div class="step-content">
              <h3>{{ $t('steps.s1Title') }}</h3>
              <p>{{ $t('steps.s1Desc') }}</p>
            </div>
          </div>
          
          <div class="step-arrow">→</div>
          
          <div class="step">
            <div class="step-num">2</div>
            <div class="step-content">
              <h3>{{ $t('steps.s2Title') }}</h3>
              <p>{{ $t('steps.s2Desc') }}</p>
            </div>
          </div>
          
          <div class="step-arrow">→</div>
          
          <div class="step">
            <div class="step-num">3</div>
            <div class="step-content">
              <h3>{{ $t('steps.s3Title') }}</h3>
              <p>{{ $t('steps.s3Desc') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Download Section -->
    <section id="download" class="download">
      <div class="container">
        <h2 class="section-title">{{ $t('download.title') }}</h2>
        <p class="section-subtitle">
          {{ $t('download.subtitle') }}
        </p>
        
        <div class="download-cards">
          <div class="download-card">
            <div class="browser-icon">🌐</div>
            <h3>{{ $t('download.chrome') }}</h3>
            <p>{{ $t('download.chromeDesc') }}</p>
            <a href="#" class="btn btn-primary" @click.prevent="showComingSoon">
              {{ $t('download.chromeBtn') }}
            </a>
          </div>
          
          <div class="download-card">
            <div class="browser-icon">🔵</div>
            <h3>{{ $t('download.edge') }}</h3>
            <p>{{ $t('download.edgeDesc') }}</p>
            <a href="#" class="btn btn-primary" @click.prevent="showComingSoon">
              {{ $t('download.edgeBtn') }}
            </a>
          </div>
          
          <div class="download-card">
            <div class="browser-icon">📦</div>
            <h3>{{ $t('download.offline') }}</h3>
            <p>{{ $t('download.offlineDesc') }}</p>
            <a href="https://github.com/kylinstar2019/OrangeCatClipperWebsite/releases" target="_blank" class="btn btn-secondary">
              {{ $t('download.offlineBtn') }}
            </a>
          </div>
        </div>
        
        <div class="version-info">
          <p>{{ $t('download.version') }}：<strong>v0.5.9</strong> | {{ $t('download.versionDate') }}：2026-07-28</p>
        </div>
      </div>
    </section>

    <!-- Roadmap Section -->
    <section id="roadmap" class="roadmap">
      <div class="container">
        <h2 class="section-title">{{ $t('roadmap.title') }}</h2>
        <p class="section-subtitle">
          {{ $t('roadmap.subtitle') }}
        </p>
        
        <div class="roadmap-timeline">
          <div class="roadmap-item completed">
            <div class="roadmap-marker">✓</div>
            <div class="roadmap-content">
              <h3>{{ $t('roadmap.r1Title') }}</h3>
              <p>{{ $t('roadmap.r1Desc') }}</p>
              <span class="roadmap-status">{{ $t('roadmap.r1Status') }}</span>
            </div>
          </div>
          
          <div class="roadmap-item completed">
            <div class="roadmap-marker">✓</div>
            <div class="roadmap-content">
              <h3>{{ $t('roadmap.r2Title') }}</h3>
              <p>{{ $t('roadmap.r2Desc') }}</p>
              <span class="roadmap-status">{{ $t('roadmap.r2Status') }}</span>
            </div>
          </div>
          
          <div class="roadmap-item current">
            <div class="roadmap-marker">●</div>
            <div class="roadmap-content">
              <h3>{{ $t('roadmap.r3Title') }}</h3>
              <p>{{ $t('roadmap.r3Desc') }}</p>
              <span class="roadmap-status current">{{ $t('roadmap.r3Status') }}</span>
            </div>
          </div>
          
          <div class="roadmap-item">
            <div class="roadmap-marker">○</div>
            <div class="roadmap-content">
              <h3>{{ $t('roadmap.r4Title') }}</h3>
              <p>{{ $t('roadmap.r4Desc') }}</p>
              <span class="roadmap-status">{{ $t('roadmap.r4Status') }}</span>
            </div>
          </div>
        </div>
        
        <div class="pricing-notice">
          <div class="notice-content">
            <h4>{{ $t('roadmap.pricingTitle') }}</h4>
            <p>
              {{ $t('roadmap.pricingDesc') }}<strong>{{ $t('roadmap.pricingDescStrong') }}</strong>{{ $t('roadmap.pricingDescEnd') }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const scrollToDownload = () => {
  document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })
}

const scrollToFeatures = () => {
  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
}

const showComingSoon = () => {
  alert(t('roadmap.comingSoon'))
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
