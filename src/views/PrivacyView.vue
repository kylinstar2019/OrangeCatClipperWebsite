<template>
  <div class="privacy-page">
    <div class="container">
      <div class="page-header">
        <h1>隐私政策</h1>
        <p class="effective-date">生效日期：2026年7月28日</p>
      </div>
      
      <div class="content">
        <section>
          <h2>概述</h2>
          <p>
            橘猫剪藏（"我们"、"本扩展"）尊重并保护所有使用服务用户的个人隐私权。
            本隐私政策将说明我们在您使用本扩展服务时如何收集、使用、储存和分享这些信息。
          </p>
        </section>

        <section>
          <h2>我们收集哪些信息</h2>
          <p>本扩展仅在以下场景收集最小必要的数据：</p>
          <table class="data-table">
            <thead>
              <tr>
                <th>数据类型</th>
                <th>用途</th>
                <th>存储位置</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>网页剪藏内容</td>
                <td>用户主动保存的网页正文、图片、代码块</td>
                <td>用户自己的语雀账号 或 本机下载目录</td>
              </tr>
              <tr>
                <td>当前页 URL/标题</td>
                <td>作为来源链接附加到剪藏内容（用户可关闭）</td>
                <td>语雀文档元数据</td>
              </tr>
              <tr>
                <td>用户选区文本</td>
                <td>划词工具栏触发时捕获</td>
                <td>不存储，仅临时传递至侧边栏</td>
              </tr>
              <tr>
                <td>语雀账号信息</td>
                <td>登录态、昵称、头像（从语雀 API 获取）</td>
                <td>扩展本地 storage</td>
              </tr>
              <tr>
                <td>国家地区码</td>
                <td>通过 ipinfo.io 获取 country 码，用于登录路由（国内微信/国外邮箱）</td>
                <td>仅 sessionStorage，浏览器关闭即清除</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2>我们不收集的信息</h2>
          <ul>
            <li>❌ 不收集浏览历史、搜索记录</li>
            <li>❌ 不收集密码、支付信息</li>
            <li>❌ 不收集跨站追踪标识</li>
            <li>❌ 不向第三方分析平台发送数据</li>
          </ul>
        </section>

        <section>
          <h2>数据流向说明</h2>
          <div class="data-flow">
            <pre>
剪藏内容 ──→ 语雀服务器（用户自己的账号）
     │
     └───→ 未登录时 → 本机下载（MD/HTML/PDF）
            </pre>
          </div>
          <p>
            剪藏内容默认保存在您登录的语雀账号下，不会被插件开发者获取。
            未登录时的本地保存文件，落在您本机浏览器下载目录，插件不持久化。
          </p>
        </section>

        <section>
          <h2>第三方服务</h2>
          <p>本扩展使用以下第三方服务：</p>
          <ul>
            <li>
              <strong>语雀 API</strong>（yuque.com）：用于保存剪藏内容、OCR 识别。
              数据仅包含剪藏内容和截图 base64，不附带用户标识。
            </li>
            <li>
              <strong>ipinfo.io</strong>：用于获取国家地区码，仅读取 country 字段，
              不持久化存储，浏览器关闭即清除。
            </li>
          </ul>
        </section>

        <section>
          <h2>Cookie 使用</h2>
          <p>
            本扩展仅在 <code>https://www.yuque.com</code> 域名下读写 CSRF token cookie：
          </p>
          <ul>
            <li>读取已存在的登录态 cookie，用于在调用语雀 API 时携带登录身份</li>
            <li>在用户首次打开语雀页面但尚未生成 CSRF token 时，写入一个随机生成的 token 以保证后续 API 调用通过校验</li>
          </ul>
          <p>不读取任何第三方网站的 cookie，不读取书签、历史、密码等其它数据。</p>
        </section>

        <section>
          <h2>数据安全</h2>
          <p>我们采取以下措施保护您的数据：</p>
          <ul>
            <li>所有数据传输均通过 HTTPS 加密</li>
            <li>本地存储数据仅保存在浏览器本地，不上传到我们的服务器</li>
            <li>不加载或执行任何远程代码，所有脚本均打包在扩展内</li>
          </ul>
        </section>

        <section>
          <h2>您的权利</h2>
          <p>您拥有以下权利：</p>
          <ul>
            <li>随时停止使用本扩展，卸载后所有本地数据将被清除</li>
            <li>在语雀平台管理或删除已保存的剪藏内容</li>
            <li>通过浏览器设置清除扩展存储的数据</li>
          </ul>
        </section>

        <section>
          <h2>政策更新</h2>
          <p>
            我们可能会不时更新本隐私政策。更新后的政策将在本页面公布，
            重大变更我们会通过扩展内通知或语雀官方渠道告知用户。
          </p>
        </section>

        <section>
          <h2>联系我们</h2>
          <p>如果您对本隐私政策有任何疑问，请通过以下方式联系我们：</p>
          <ul>
            <li>问题反馈：<a href="https://www.yuque.com/feedbacks/new" target="_blank">https://www.yuque.com/feedbacks/new</a></li>
            <li>官方文档：<a href="https://www.yuque.com/yuque/yuque-browser-extension/welcome" target="_blank">https://www.yuque.com/yuque/yuque-browser-extension/welcome</a></li>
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
