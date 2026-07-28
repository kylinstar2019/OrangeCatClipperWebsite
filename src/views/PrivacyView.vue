<template>
  <div class="privacy-page">
    <div class="container">
      <div class="page-header">
        <h1>{{ $t('privacy.title') }}</h1>
        <p class="effective-date">{{ $t('privacy.effectiveDate') }}：2026-07-28</p>
      </div>
      
      <div class="content">
        <section>
          <h2>{{ $t('privacy.overview') }}</h2>
          <p>{{ $t('privacy.overviewText') }}</p>
        </section>

        <section>
          <h2>{{ $t('privacy.collectTitle') }}</h2>
          <p>{{ $t('privacy.collectIntro') }}</p>
          <table class="data-table">
            <thead>
              <tr>
                <th>{{ $t('privacy.colType') }}</th>
                <th>{{ $t('privacy.colUse') }}</th>
                <th>{{ $t('privacy.colLocation') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{{ $t('privacy.row1Type') }}</td>
                <td>{{ $t('privacy.row1Use') }}</td>
                <td>{{ $t('privacy.row1Location') }}</td>
              </tr>
              <tr>
                <td>{{ $t('privacy.row2Type') }}</td>
                <td>{{ $t('privacy.row2Use') }}</td>
                <td>{{ $t('privacy.row2Location') }}</td>
              </tr>
              <tr>
                <td>{{ $t('privacy.row3Type') }}</td>
                <td>{{ $t('privacy.row3Use') }}</td>
                <td>{{ $t('privacy.row3Location') }}</td>
              </tr>
              <tr>
                <td>{{ $t('privacy.row4Type') }}</td>
                <td>{{ $t('privacy.row4Use') }}</td>
                <td>{{ $t('privacy.row4Location') }}</td>
              </tr>
              <tr>
                <td>{{ $t('privacy.row5Type') }}</td>
                <td>{{ $t('privacy.row5Use') }}</td>
                <td>{{ $t('privacy.row5Location') }}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2>{{ $t('privacy.notCollect') }}</h2>
          <ul>
            <li>{{ $t('privacy.nc1') }}</li>
            <li>{{ $t('privacy.nc2') }}</li>
            <li>{{ $t('privacy.nc3') }}</li>
            <li>{{ $t('privacy.nc4') }}</li>
          </ul>
        </section>

        <section>
          <h2>{{ $t('privacy.flowTitle') }}</h2>
          <div class="data-flow">
            <pre>
{{ $t('privacy.row1Type') }} ──→ Yuque Server (User Account)
     │
     └───→ Not Logged In → Local Download (MD/HTML/PDF)
            </pre>
          </div>
          <p>{{ $t('privacy.flowText') }}</p>
        </section>

        <section>
          <h2>{{ $t('privacy.thirdParty') }}</h2>
          <p>{{ $t('privacy.thirdPartyIntro') }}</p>
          <ul>
            <li>
              <strong>{{ $t('privacy.tp1Title') }}</strong>{{ $t('privacy.tp1Desc') }}
            </li>
            <li>
              <strong>{{ $t('privacy.tp2Title') }}</strong>{{ $t('privacy.tp2Desc') }}
            </li>
          </ul>
        </section>

        <section>
          <h2>{{ $t('privacy.cookie') }}</h2>
          <p>{{ $t('privacy.cookieText') }}</p>
          <ul>
            <li>{{ $t('privacy.ck1') }}</li>
            <li>{{ $t('privacy.ck2') }}</li>
          </ul>
          <p>{{ $t('privacy.ck3') }}</p>
        </section>

        <section>
          <h2>{{ $t('privacy.security') }}</h2>
          <ul>
            <li>{{ $t('privacy.sec1') }}</li>
            <li>{{ $t('privacy.sec2') }}</li>
            <li>{{ $t('privacy.sec3') }}</li>
          </ul>
        </section>

        <section>
          <h2>{{ $t('privacy.rights') }}</h2>
          <ul>
            <li>{{ $t('privacy.rt1') }}</li>
            <li>{{ $t('privacy.rt2') }}</li>
            <li>{{ $t('privacy.rt3') }}</li>
          </ul>
        </section>

        <section>
          <h2>{{ $t('privacy.update') }}</h2>
          <p>{{ $t('privacy.updateText') }}</p>
        </section>

        <section>
          <h2>{{ $t('privacy.contact') }}</h2>
          <p>{{ $t('privacy.contactIntro') }}</p>
          <ul>
            <li>{{ $t('privacy.feedback') }}：<a href="https://www.yuque.com/feedbacks/new" target="_blank">https://www.yuque.com/feedbacks/new</a></li>
            <li>{{ $t('privacy.docs') }}：<a href="https://www.yuque.com/yuque/yuque-browser-extension/welcome" target="_blank">https://www.yuque.com/yuque/yuque-browser-extension/welcome</a></li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.privacy-page {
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
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  color: var(--dark);
  padding-bottom: 12px;
  border-bottom: 2px solid var(--secondary);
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

.data-table {
  width: 100%;
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 14px;
}

.data-table th,
.data-table td {
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid #e5e5e5;
}

.data-table th {
  background: var(--light-gray);
  font-weight: 600;
  color: var(--dark);
}

.data-table td {
  color: var(--gray);
  vertical-align: top;
}

.data-table tr:hover {
  background: var(--light);
}

.data-flow {
  background: var(--light-gray);
  padding: 24px;
  border-radius: 8px;
  margin: 24px 0;
  overflow-x: auto;
}

.data-flow pre {
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 14px;
  color: var(--dark);
  line-height: 1.6;
  margin: 0;
}

code {
  background: var(--light-gray);
  padding: 2px 8px;
  border-radius: 4px;
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 14px;
}

a {
  color: var(--primary);
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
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
  
  .data-table {
    font-size: 12px;
  }
  
  .data-table th,
  .data-table td {
    padding: 12px 8px;
  }
}
</style>
