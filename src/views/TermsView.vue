<template>
  <div class="terms-page">
    <div class="container">
      <div class="page-header">
        <h1>{{ $t('terms.title') }}</h1>
        <p class="effective-date">{{ $t('terms.effectiveDate') }}：2026-07-28</p>
      </div>
      
      <div class="content">
        <section>
          <h2>{{ $t('terms.s1Title') }}</h2>
          <p>{{ $t('terms.s1Text') }}</p>
        </section>

        <section>
          <h2>{{ $t('terms.s2Title') }}</h2>
          <p>{{ $t('terms.s2Text') }}</p>
          <ul>
            <li>{{ $t('terms.s2li1') }}</li>
            <li>{{ $t('terms.s2li2') }}</li>
            <li>{{ $t('terms.s2li3') }}</li>
            <li>{{ $t('terms.s2li4') }}</li>
            <li>{{ $t('terms.s2li5') }}</li>
          </ul>
          <p>{{ $t('terms.s2End') }}</p>
        </section>

        <section>
          <h2>{{ $t('terms.s3Title') }}</h2>
          <p>{{ $t('terms.s3Text') }}</p>
          <p>{{ $t('terms.s3NoTitle') }}</p>
          <ul>
            <li>{{ $t('terms.s3li1') }}</li>
            <li>{{ $t('terms.s3li2') }}</li>
            <li>{{ $t('terms.s3li3') }}</li>
            <li>{{ $t('terms.s3li4') }}</li>
            <li>{{ $t('terms.s3li5') }}</li>
          </ul>
        </section>

        <section>
          <h2>{{ $t('terms.s4Title') }}</h2>
          <p>{{ $t('terms.s4Text') }}</p>
          <p>{{ $t('terms.s4Trademark') }}</p>
        </section>

        <section>
          <h2>{{ $t('terms.s5Title') }}</h2>
          <p>{{ $t('terms.s5Text') }}</p>
          <ul>
            <li>{{ $t('terms.s5li1') }}</li>
            <li>{{ $t('terms.s5li2') }}</li>
            <li>{{ $t('terms.s5li3') }}</li>
          </ul>
        </section>

        <section>
          <h2>{{ $t('terms.s6Title') }}</h2>
          <p>{{ $t('terms.s6Text') }}</p>
          <ul>
            <li>{{ $t('terms.s6li1') }}</li>
            <li>{{ $t('terms.s6li2') }}</li>
            <li>{{ $t('terms.s6li3') }}</li>
          </ul>
          <p>{{ $t('terms.s6End') }}</p>
        </section>

        <section>
          <h2>{{ $t('terms.s7Title') }}</h2>
          <p>{{ $t('terms.s7Text') }}</p>
          <ul>
            <li>{{ $t('terms.s7li1') }}</li>
            <li>{{ $t('terms.s7li2') }}</li>
          </ul>
          <p>{{ $t('terms.s7End') }}</p>
        </section>

        <section>
          <h2>{{ $t('terms.s8Title') }}</h2>
          <p>{{ $t('terms.s8Text') }}</p>
          <p>{{ $t('terms.s8End') }}</p>
        </section>

        <section>
          <h2>{{ $t('terms.s9Title') }}</h2>
          <p>{{ $t('terms.s9Text') }}</p>
        </section>

        <section>
          <h2>{{ $t('terms.s10Title') }}</h2>
          <p>{{ $t('terms.s10Text') }}</p>
        </section>

        <section>
          <h2>{{ $t('terms.s11Title') }}</h2>
          <p>{{ $t('terms.s11Text') }}</p>
          <ul>
            <li>{{ $t('terms.feedback') }}：<a href="https://www.yuque.com/feedbacks/new" target="_blank">https://www.yuque.com/feedbacks/new</a></li>
            <li>{{ $t('terms.docs') }}：<a href="https://www.yuque.com/yuque/yuque-browser-extension/welcome" target="_blank">https://www.yuque.com/yuque/yuque-browser-extension/welcome</a></li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.terms-page {
  padding: 120px 0 80px;
  background: var(--light);
  min-height: 100vh;
}

.page-header {
  text-align: center;
  margin-bottom: 60px;
}

.page-header h1 {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 16px;
  color: var(--dark);
}

.effective-date {
  color: var(--gray);
  font-size: 16px;
}

.content {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  padding: 60px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

section {
  margin-bottom: 48px;
}

section:last-child {
  margin-bottom: 0;
}

h2 {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 20px;
  color: var(--dark);
}

p {
  color: var(--gray);
  line-height: 1.8;
  margin-bottom: 16px;
}

ul {
  margin: 16px 0;
  padding-left: 24px;
}

li {
  color: var(--gray);
  line-height: 1.8;
  margin-bottom: 12px;
}

a {
  color: var(--primary);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

strong {
  color: var(--dark);
  font-weight: 600;
}

@media (max-width: 768px) {
  .content {
    padding: 32px 20px;
  }
  
  .page-header h1 {
    font-size: 32px;
  }
  
  h2 {
    font-size: 20px;
  }
}
</style>
