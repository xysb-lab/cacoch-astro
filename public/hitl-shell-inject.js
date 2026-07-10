// hitl-shell-inject.js — 注入 nav + sidebar 到現有 HTML 提案頁
// 用法：每頁 <script src="/portal/astro-cacoch/hitl-shell-inject.js" defer></script>
(function() {
  'use strict';
  if (document.getElementById('hitl-shell')) return; // 避免重複注入

  const shell = document.createElement('div');
  shell.id = 'hitl-shell';
  shell.innerHTML = `
    <div class="hitl-shell-nav">
      <div class="hitl-shell-nav-inner">
        <a href="/hitl/" class="hitl-shell-back">← 回展廳</a>
        <span class="hitl-shell-brand">CacoCh · <em>HITL</em></span>
        <a href="/hitl/">瀑布流</a>
      </div>
    </div>
  `;

  const style = document.createElement('style');
  style.textContent = `
    .hitl-shell-nav {
      position: sticky; top: 0; z-index: 999;
      background: #fff; border-bottom: 1px solid #e0d8c9;
      padding: 0 20px; font-family: 'Hanken Grotesk','Noto Sans TC',system-ui,sans-serif;
      backdrop-filter: blur(8px);
    }
    .hitl-shell-nav-inner {
      max-width: 1300px; margin: 0 auto;
      display: flex; align-items: center; gap: 12px; height: 48px;
    }
    .hitl-shell-brand {
      font: 600 14px/1 'Newsreader','Noto Serif TC',Georgia,serif;
      color: #141413; margin-right: auto;
    }
    .hitl-shell-brand em { font-style: normal; color: #a64a2c; }
    .hitl-shell-nav a {
      font-size: 13px; font-weight: 600; color: #3d3a35;
      text-decoration: none; padding: 4px 10px; border-radius: 6px;
      transition: background .15s;
    }
    .hitl-shell-nav a:hover { background: #f0eee6; color: #a64a2c; }
    .hitl-shell-back { color: #a64a2c !important; display: inline-flex; align-items: center; gap: 4px; }
    body { padding-top: 0 !important; } /* reset any body padding */
  `;

  document.head.appendChild(style);
  document.body.insertBefore(shell, document.body.firstChild);
})();
