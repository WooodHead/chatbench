/**
 * ChatBench 静态页面模板渲染器：植物翡翠绿（#0F6E4A）+ 暖黄铜（#B45309）+ 淡鼠尾草白（#F3F7F4），
 * 顶部编辑报头 + 实时 wa.me 指令条布局，无紫色、无左侧彩条、无卡片嵌套。
 */
import { SITE } from '../src/identity.js';
import { PRESETS } from '../src/presets.js';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const CSS = `
:root{
  --bg:#F3F7F4;--surface:#FFFFFF;--tray:#E5EFE8;--ink:#122119;--ink-2:#465B4F;--line:#D2E0D7;
  --accent:#0F6E4A;--accent-h:#0B5338;--accent-soft:#E1F3EB;--brass:#B45309;--brass-soft:#FEF3C7;
  --ok:#15803D;--ok-soft:#E5F5EC;--warn:#B45309;--warn-soft:#FEF3C7;--bad:#BE123C;--bad-soft:#FCE8EC;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;overflow-x:clip;background:var(--bg);color:var(--ink);font:15px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
a{color:var(--accent);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:1160px;margin:0 auto;padding:0 20px}
.nav{background:var(--surface);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:20}
.nav-in{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;flex-wrap:wrap;padding:8px 0}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-weight:750;font-size:17px;white-space:nowrap}
.brand img{width:28px;height:28px;border-radius:6px;display:block}
.nav-links{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.nav-links a{color:var(--ink-2);font-weight:500;font-size:14px;white-space:nowrap}
.nav-links a:hover{color:var(--ink);text-decoration:none}
.nav-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:600 13.5px/1.2 inherit;cursor:pointer;white-space:nowrap}
.btn:hover{border-color:var(--ink-2);text-decoration:none}
.btn-pri{background:var(--accent);border-color:var(--accent);color:#FFFFFF}
.btn-pri:hover{background:var(--accent-h);border-color:var(--accent-h);color:#FFFFFF}
.btn-dark{background:var(--ink);border-color:var(--ink);color:#FFFFFF}
.btn-dark:hover{opacity:.92;color:#FFFFFF}
.eyebrow{display:inline-block;padding:4px 10px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font-size:12px;font-weight:650;margin-bottom:10px}
h1{font-style:normal;font-size:clamp(28px,4vw,44px);line-height:1.14;letter-spacing:-0.025em;margin:0 0 12px;overflow-wrap:anywhere;min-width:0}
h2{font-style:normal;font-size:clamp(22px,2.8vw,28px);line-height:1.25;margin:0 0 14px;letter-spacing:-0.015em;overflow-wrap:anywhere}
h3{font-style:normal;font-size:17px;line-height:1.35;margin:0 0 8px}
.lead{color:var(--ink-2);font-size:16px;max-width:62ch;margin:0 0 16px}
.masthead{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;padding:38px 0 22px;flex-wrap:wrap}
.chip-row{display:flex;gap:8px;flex-wrap:wrap}
.chip{padding:6px 12px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink-2);font:600 13px/1.2 inherit;cursor:pointer;white-space:nowrap}
.chip.is-on{background:var(--ink);border-color:var(--ink);color:#FFFFFF}
.wa-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:22px}
.wa-card-flush{border:none;box-shadow:0 1px 4px rgba(18,33,25,.08)}
.cmd-strip{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:24px;align-items:start}
.wa-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:14px}
.field label{display:block;font-size:12px;font-weight:700;color:var(--ink-2);margin-bottom:4px}
.field input,.field select,textarea{width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:7px;background:var(--surface);color:var(--ink);font:14px/1.4 inherit}
.url-out{width:100%;padding:9px 10px;border:1px solid var(--line);border-radius:7px;background:var(--tray);color:var(--ink);font:12.5px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;margin-bottom:10px}
.bubble-tray{background:var(--tray);border-radius:10px;padding:18px;margin-bottom:12px}
.bubble-msg{background:#FFFFFF;border-radius:12px 12px 12px 3px;padding:12px 14px;color:var(--ink);font-size:14px;line-height:1.5;box-shadow:0 1px 2px rgba(18,33,25,.06)}
.kpi-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.kpi-cell{background:var(--tray);border-radius:9px;padding:12px}
.kpi-lbl{font-size:11px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:var(--ink-2)}
.kpi-val{font-size:21px;font-weight:800;line-height:1.15;color:var(--ink);margin-top:4px}
.kpi-val.is-accent{color:var(--accent)}
.muted-note{font-size:12.5px;color:var(--ink-2);margin:0}
.col3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;padding:34px 0 38px}
.col3 p{margin:6px 0 0;color:var(--ink-2);font-size:14px}
.col3-tag{font-size:12px;font-weight:800;color:var(--accent);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px;display:block}
.table-wrap{width:100%;overflow-x:auto;border:1px solid var(--line);border-radius:10px;background:var(--surface)}
.wa-card .table-wrap{border:none;border-radius:8px}
table{width:100%;border-collapse:collapse;font-size:13.5px}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}
th{background:var(--tray);font-size:12px;text-transform:uppercase;letter-spacing:.03em;color:var(--ink-2)}
tr:last-child td{border-bottom:none}
tr.is-us td{background:var(--accent-soft);font-weight:700}
.guide-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding-bottom:44px}
.guide-card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px;display:flex;flex-direction:column;gap:8px}
.guide-card p{margin:0;color:var(--ink-2);font-size:13.5px}
.pill-badge{display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:700;white-space:nowrap}
.pill-badge.is-ok{background:var(--ok-soft);color:var(--ok)}
.pill-badge.is-warn{background:var(--warn-soft);color:var(--warn)}
.pill-badge.is-bad{background:var(--bad-soft);color:var(--bad)}
.app-top{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:28px 0 14px;flex-wrap:wrap}
.wa-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.wa-tab{padding:8px 14px;border-radius:8px;border:none;background:var(--tray);color:var(--ink-2);font:650 13.5px/1.2 inherit;cursor:pointer;white-space:nowrap}
.wa-tab.is-on{background:var(--ink);color:#FFFFFF}
.app-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:20px;align-items:start}
.wa-check-row{display:flex;align-items:center;gap:12px;padding:9px 12px;background:var(--tray);border-radius:8px;margin-bottom:8px;font-size:13.5px}
.wa-check-id{font-weight:800;color:var(--accent);min-width:48px}
.wa-check-lbl{flex:1;min-width:0}
.csv-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0}
.kpi-tray-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:14px}
.tray-box{background:var(--tray);border-radius:10px;padding:16px;margin-bottom:14px}
.code-box{width:100%;min-height:110px;font:12.5px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:10px;margin:6px 0 12px}
.btn-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.article-wrap{max-width:780px;margin:0 auto;padding:34px 0 56px}
article table{margin:16px 0}
article details{background:var(--surface);border:1px solid var(--line);border-radius:9px;padding:12px 14px;margin:10px 0}
article summary{font-weight:700;cursor:pointer}
.pricing-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;max-width:860px;margin:24px auto 52px}
.price-num{font-size:40px;font-weight:850;color:var(--ink);margin:8px 0}
.foot{border-top:1px solid var(--line);padding:22px 0;margin-top:32px;color:var(--ink-2);font-size:12.5px}
.foot-in{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:center}
.foot-links{display:flex;gap:16px;flex-wrap:wrap}
.foot-links a{color:var(--ink-2)}
@media(max-width:900px){
  .cmd-strip,.col3,.app-grid,.pricing-grid,.guide-grid{grid-template-columns:minmax(0,1fr)}
  .csv-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media(max-width:520px){
  .form-grid,.kpi-strip,.kpi-tray-2{grid-template-columns:minmax(0,1fr)}
  .wrap{padding:0 14px}
}
`;

function layout({ lang, title, desc, path, body, script = '', jsonLd = '' }) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const switchHref = zh ? (path.replace(/^\/zh/, '') || '/') : (path === '/' ? '/zh' : `/zh${path}`);
  const switchLbl = zh ? 'EN' : '中文';
  return `<!doctype html>
<html lang="${zh ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} — ${SITE.name}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE.origin}${path}">
<link rel="icon" type="image/png" href="/assets/favicon-64.png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<meta property="og:title" content="${esc(title)} — ${SITE.name}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE.origin}/assets/logo-512.png">
<style>${CSS}</style>
${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}
</head>
<body>
<header class="nav"><div class="wrap nav-in">
  <a class="brand" href="${base || '/'}"><img src="/assets/favicon-64.png" alt="${SITE.name}" width="28" height="28"><span>${SITE.name}</span></a>
  <nav class="nav-links">
    <a href="${base}/app">${zh ? '工作台' : 'Workbench'}</a>
    <a href="${base}/guides">${zh ? '指南' : 'Guides'}</a>
    <a href="${base}/pricing">${zh ? '定价 ($19)' : 'Pricing ($19)'}</a>
  </nav>
  <div class="nav-actions">
    <a class="btn" href="${switchHref}">${switchLbl}</a>
    <button type="button" class="btn" id="top-login">${zh ? '登录' : 'Sign in'}</button>
    <a class="btn btn-dark" href="${base}/app">${zh ? '打开工具' : 'Open App'}</a>
  </div>
</div></header>
<main class="wrap">${body}</main>
<footer class="foot"><div class="wrap foot-in">
  <span>© 2026 ${SITE.name} · ${zh ? '独立链接与利润规划工具，与 WhatsApp 或 Meta 无关；不代发消息，请勿在聊天中收取银行卡号。' : 'Independent link & profit helper; not affiliated with WhatsApp or Meta; sends zero live messages; never request card numbers in chat.'}</span>
  <div class="foot-links">
    <a href="${base}/guides">${zh ? '指南' : 'Guides'}</a>
    <a href="${base}/pricing">${zh ? '定价' : 'Pricing'}</a>
    <a href="${base}/privacy">${zh ? '隐私' : 'Privacy'}</a>
    <a href="${base}/terms">${zh ? '条款' : 'Terms'}</a>
    <a href="mailto:${SITE.email}">${SITE.email}</a>
  </div>
</div></footer>
<script type="module" src="/src/login.js"></script>
${script}
</body></html>`;
}

export function renderLanding(lang, guides) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `
<section class="masthead">
  <div>
    <span class="eyebrow">${zh ? '浏览器本地运行 · 无月费 · $19 一次买断' : 'Browser RAM only · Zero renewals · $19 once'}</span>
    <h1>${zh ? '生成规范 WhatsApp 下单链接，本地审核联系人表格' : 'Build WhatsApp order links and audit contact CSVs locally'}</h1>
    <p class="lead">${zh ? '面向烘焙坊、花艺定制与外贸批发卖家。实时校验 E.164 国际号码、扣除客服人工算净利、审核 5,000 行表格并导出不足 2 KB 静态按钮卡。' : 'Built for local bakeries, florists, and B2B wholesalers. Format E.164 wa.me order URLs, price support-labor net profit, audit 5,000 CSV rows in RAM, and export <2 KB HTML button cards.'}</p>
    <div class="chip-row">
      ${PRESETS.map((p, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-hero-preset="${p.id}">${esc(zh ? p.labelZh : p.labelEn)}</button>`).join('')}
    </div>
  </div>
  <div class="btn-row">
    <a class="btn btn-pri" href="${base}/app">${zh ? '打开免费工作台 →' : 'Open Free Workbench →'}</a>
    <a class="btn" href="${base}/pricing">${zh ? '定价 ($19 买断)' : 'Pricing ($19)'}</a>
  </div>
</section>

<section class="wa-card">
  <div class="cmd-strip">
    <div>
      <div class="wa-head">
        <strong>${zh ? '实时 wa.me 下单链接生成器' : 'Live wa.me Click-to-Order Builder'}</strong>
        <span class="pill-badge is-ok" id="wa-len-badge">0 / 2000</span>
      </div>
      <div class="form-grid">
        <div class="field"><label>${zh ? '国际号码（E.164）' : 'Phone (E.164)'}</label><input id="h-phone" type="text" value="+1 415 555 0194"></div>
        <div class="field"><label>${zh ? '商品或套餐名称' : 'Product / Item'}</label><input id="h-prod" type="text" value="Sourdough Weekend Box"></div>
        <div class="field"><label>${zh ? '数量' : 'Qty'}</label><input id="h-qty" type="number" min="1" value="2"></div>
        <div class="field"><label>${zh ? '自提或交货备注' : 'Pickup / Note'}</label><input id="h-note" type="text" value="Pickup Saturday before 11am"></div>
      </div>
      <input class="url-out" id="wa-url-out" type="text" readonly>
      <div class="btn-row">
        <button type="button" class="btn btn-pri" id="btn-hero-copy">${zh ? '复制下单链接' : 'Copy Order Link'}</button>
        <span class="muted-note" id="wa-phone-meta"></span>
      </div>
    </div>
    <div>
      <div class="bubble-tray">
        <p class="muted-note" style="margin:0 0 8px;font-weight:700">${zh ? '买家预填消息预览' : 'Pre-filled message preview'}</p>
        <div class="bubble-msg" id="wa-bubble-text"></div>
      </div>
      <div class="kpi-strip">
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '预估月净利' : 'NET / MO'}</div><div class="kpi-val is-accent" id="hk-profit">$0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '客服人工费' : 'LABOR / MO'}</div><div class="kpi-val" id="hk-labor">$0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '净利率' : 'NET %'}</div><div class="kpi-val" id="hk-margin">0%</div></div>
      </div>
    </div>
  </div>
</section>

<section class="col3">
  <div><span class="col3-tag">01 · ${zh ? '链接校验' : 'Syntax Check'}</span><h3>${zh ? 'E.164 号码与编码长度一次核准' : 'Catch broken phone formats & URL caps'}</h3><p>${zh ? '自动剔除括号空格与多余符号，实时拦截超过 2,000 字符的冗长链接，防止手机端点击打不开。' : 'Strip formatting safely, validate 7–15 digits, and flag URLs crossing the 2,000-character mobile limit.'}</p></div>
  <div><span class="col3-tag">02 · ${zh ? '批量审核' : '5,000-Row Audit'}</span><h3>${zh ? '本地清理退订、重复与隐私字段' : 'Audit contact CSVs strictly in browser RAM'}</h3><p>${zh ? '绝不上传客户号码表。一键标出未同意订阅、异常号码、公式风险、邮箱与银行卡号字样。' : 'Files never leave your device. Flag opt-outs, invalid phones, duplicates, formulas, and card hints offline.'}</p></div>
  <div><span class="col3-tag">03 · ${zh ? '零脚本卡片' : 'Zero-JS Embed'}</span><h3>${zh ? '替代高价按月聊天按钮插件' : 'Save up to $5,381 across 10 stores in 3 yrs'}</h3><p>${zh ? '生成不到 2 KB 的轻量 HTML 下单按钮卡与 JSON 配置，零外部请求、无按店月费负担。' : 'Export <2 KB self-contained HTML order cards and JSON link packs with zero monthly plugin renewals.'}</p></div>
</section>

<section>
  <h2>${zh ? '实用专题指南' : 'Practical Guides'}</h2>
  <div class="guide-grid">
    ${guides.map((g) => `<a class="guide-card" href="${base}/guides/${g.slug}"><h3>${esc(zh ? g.titleZh : g.titleEn)}</h3><p>${esc(zh ? g.descZh : g.descEn)}</p></a>`).join('')}
  </div>
</section>`;
  return layout({
    lang,
    title: zh ? 'WhatsApp 下单链接、利润核算与 5,000 行 CSV 审核工作台' : 'WhatsApp Click-to-Order Link Builder, Profit & CSV Audit Workbench',
    desc: zh ? '本地生成规范 wa.me 下单链接、扣除人工成本核算净利、审核 5,000 行表格并导出不足 2 KB 零脚本按钮卡。' : 'Format E.164 wa.me links, model chat-support profit, audit 5,000 CSV rows in browser RAM, and export <2 KB HTML order cards.',
    path: base || '/',
    body,
    script: '<script type="module" src="/src/landing.js"></script>',
  });
}

export function renderApp(lang) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `
<div class="app-top">
  <h1>${zh ? 'WhatsApp 接单与利润工作台' : 'WhatsApp Order & Margin Workbench'}</h1>
  <div class="btn-row">
    <span class="pill-badge is-warn" id="plan-badge">${zh ? '免费 · 上限 20 行' : 'Free · 20-row cap'}</span>
    <button type="button" class="btn btn-pri" data-checkout-pro>${zh ? '购买 Pro ($19)' : 'Buy Pro ($19)'}</button>
  </div>
</div>
<div class="wa-tabs">
  <button type="button" class="wa-tab is-on" data-tab="sim">${zh ? '1. 链接与利润' : '1. Link & Profit'}</button>
  <button type="button" class="wa-tab" data-tab="qa">${zh ? '2. WA01–WA10 与成本' : '2. WA01–WA10 & Cost'}</button>
  <button type="button" class="wa-tab" data-tab="csv">${zh ? '3. 联系人 CSV' : '3. Contact CSV'}</button>
  <button type="button" class="wa-tab" data-tab="card">${zh ? '4. 按钮卡与 JSON' : '4. Card & JSON'}</button>
</div>
<div class="chip-row" style="margin-bottom:14px">
  ${PRESETS.map((p, i) => `<button type="button" class="chip${i === 0 ? ' is-on' : ''}" data-preset="${p.id}">${esc(zh ? p.labelZh : p.labelEn)}</button>`).join('')}
</div>

<div data-panel="sim">
  <div class="app-grid">
    <div class="wa-card">
      <div class="form-grid">
        <div class="field"><label>${zh ? '商家名称' : 'Business Name'}</label><input id="in-biz" type="text"></div>
        <div class="field"><label>${zh ? '国际号码（E.164）' : 'Phone (E.164)'}</label><input id="in-phone" type="text"></div>
        <div class="field"><label>${zh ? '商品名称' : 'Product / Item'}</label><input id="in-prod" type="text"></div>
        <div class="field"><label>${zh ? '默认数量' : 'Quantity'}</label><input id="in-qty" type="number" min="1"></div>
        <div class="field"><label>${zh ? '备注提示' : 'Pickup / Note'}</label><input id="in-note" type="text"></div>
        <div class="field"><label>${zh ? '月聊天成交单数' : 'Monthly Orders'}</label><input id="in-orders" type="number" min="1"></div>
        <div class="field"><label>${zh ? '平均客单价 ($)' : 'Avg Order ($)'}</label><input id="in-aov" type="number" min="1"></div>
        <div class="field"><label>${zh ? '商品毛利率 (%)' : 'Gross Margin (%)'}</label><input id="in-gm" type="number" min="5" max="95"></div>
        <div class="field"><label>${zh ? '单笔客服耗时 (分)' : 'Handle Time (min)'}</label><input id="in-mins" type="number" min="0" step="0.5"></div>
        <div class="field"><label>${zh ? '客服时薪 ($/h)' : 'Hourly Wage ($/h)'}</label><input id="in-wage" type="number" min="0" step="1"></div>
        <div class="field"><label>${zh ? '单笔消息模板费 ($)' : 'Template Fee ($)'}</label><input id="in-fee" type="number" min="0" step="0.01"></div>
        <div class="field"><label>${zh ? '订阅同意比例 (%)' : 'Opt-In Consent (%)'}</label><input id="in-consent" type="number" min="0" max="100"></div>
      </div>
      <p style="margin:6px 0 0;font-size:13px"><label><input type="checkbox" id="in-notice" checked> ${zh ? '附带非 Meta 关联与禁收银行卡号声明' : 'Attach non-Meta & no-card-in-chat notice'}</label></p>
    </div>
    <div class="wa-card">
      <div class="wa-head"><strong>${zh ? '聊天接单利润摘要' : 'Chat Commerce Summary'}</strong><span class="pill-badge is-ok" id="sum-badge">OK</span></div>
      <div class="kpi-tray-2">
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '预估月净利' : 'NET PROFIT / MO'}</div><div class="kpi-val is-accent" id="sum-profit">$0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '单笔净利' : 'NET / ORDER'}</div><div class="kpi-val" id="sum-per-order">$0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '人工总支出' : 'LABOR COST'}</div><div class="kpi-val" id="sum-labor">$0</div></div>
        <div class="kpi-cell"><div class="kpi-lbl">${zh ? '净利率' : 'NET MARGIN'}</div><div class="kpi-val" id="sum-margin">0%</div></div>
      </div>
      <div class="bubble-tray"><div class="bubble-msg" id="sum-bubble"></div></div>
      <label style="font-size:12px;font-weight:700;color:var(--ink-2)">wa.me URL</label>
      <input class="url-out" id="sum-url" type="text" readonly>
    </div>
  </div>
</div>

<div data-panel="qa" hidden>
  <div class="wa-card" style="margin-bottom:18px">
    <div class="wa-head"><strong>${zh ? 'WA01–WA10 接单合规核查' : 'WA01–WA10 Link & Margin Checks'}</strong><span class="pill-badge is-ok" id="qa-summary">10/10</span></div>
    <div id="qa-list"></div>
  </div>
  <div class="wa-card">
    <h3 style="margin-bottom:12px">${zh ? '4×4 三年聊天插件费用对比' : '4×4 Three-Year WhatsApp App Cost Matrix'}</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>${zh ? '产品' : 'Product'}</th><th>${zh ? '计费' : 'Billing'}</th><th>${zh ? '1 店' : '1 Store'}</th><th>${zh ? '3 店' : '3 Stores'}</th><th>${zh ? '5 店' : '5 Stores'}</th><th>${zh ? '10 店' : '10 Stores'}</th></tr></thead>
      <tbody id="cost-body"></tbody>
    </table></div>
  </div>
</div>

<div data-panel="csv" hidden>
  <div class="wa-card">
    <div class="wa-head"><strong>${zh ? '本地联系人 / 订单 CSV 审核（上限 5,000 行）' : 'Bulk WhatsApp CSV Audit (up to 5,000 rows)'}</strong><button type="button" class="btn btn-pri" id="btn-export-csv">${zh ? '导出安全 CSV' : 'Export Safe CSV'}</button></div>
    <div class="btn-row" style="margin-bottom:10px">
      <input type="file" id="csv-file" accept=".csv,text/csv" hidden>
      <button type="button" class="btn" id="btn-file-csv">${zh ? '上传本地 CSV' : 'Upload Local CSV'}</button>
      <button type="button" class="btn" id="btn-load-clean">${zh ? '载入干净示例' : 'Load Clean Sample'}</button>
      <button type="button" class="btn" id="btn-load-issue">${zh ? '载入异常示例' : 'Load Issue Demo'}</button>
    </div>
    <textarea id="csv-input" rows="7" style="font:12.5px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace"></textarea>
    <p style="font-size:13px;font-weight:650;color:var(--brass);margin:6px 0 0" id="csv-trunc"></p>
    <div class="csv-kpis">
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '总行数' : 'ROWS'}</div><div class="kpi-val" id="csv-rows">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '异常行' : 'ISSUES'}</div><div class="kpi-val" id="csv-issues">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '公式风险' : 'FORMULA'}</div><div class="kpi-val" id="csv-formula">0</div></div>
      <div class="kpi-cell"><div class="kpi-lbl">${zh ? '干净占比' : 'CLEAN %'}</div><div class="kpi-val" id="csv-clean">100%</div></div>
    </div>
    <div class="table-wrap"><table>
      <thead><tr><th>#</th><th>ID</th><th>${zh ? '号码' : 'Phone'}</th><th>${zh ? '同意状态' : 'Consent'}</th><th>${zh ? 'URL 长度' : 'Len'}</th><th>${zh ? '标记' : 'Flags'}</th></tr></thead>
      <tbody id="csv-tbody"></tbody>
    </table></div>
  </div>
</div>

<div data-panel="card" hidden>
  <div class="wa-card wa-card-flush">
    <div class="wa-head"><strong>${zh ? '零脚本 WhatsApp 下单按钮卡（低于 2 KB）' : 'Zero-JS Order Button Card (<2 KB)'}</strong><span class="pill-badge is-ok" id="card-bytes">0 B</span></div>
    <div class="tray-box" id="card-preview"></div>
    <label style="font-size:12.5px;font-weight:700">${zh ? 'HTML 卡片代码' : 'HTML Card Snippet'}</label>
    <textarea class="code-box" id="card-html-box" readonly></textarea>
    <label style="font-size:12.5px;font-weight:700">${zh ? '链接包 JSON 配置' : 'Order Link Bundle JSON'}</label>
    <textarea class="code-box" id="json-box" readonly></textarea>
    <div class="btn-row">
      <button type="button" class="btn btn-dark" id="btn-copy-html">${zh ? '复制 HTML' : 'Copy HTML'}</button>
      <button type="button" class="btn" id="btn-copy-json">${zh ? '复制 JSON' : 'Copy JSON'}</button>
      <button type="button" class="btn" id="btn-dl-json">${zh ? '下载 JSON' : 'Download JSON'}</button>
      <button type="button" class="btn btn-pri" id="btn-create-share">${zh ? '生成 90 天简报' : 'Create 90-Day Share'}</button>
    </div>
    <p class="muted-note" id="share-result" style="margin-top:10px"></p>
  </div>
</div>`;
  return layout({
    lang,
    title: zh ? 'WhatsApp 接单与利润工作台' : 'WhatsApp Order & Margin Workbench',
    desc: zh ? '规范 E.164 号码与 wa.me 链接，核查 WA01–WA10，审核 5,000 行 CSV 并导出低于 2 KB 按钮卡。' : 'Validate E.164 wa.me links, verify WA01–WA10, audit 5,000 CSV rows, and export <2 KB HTML order cards.',
    path: `${base}/app`,
    body,
    script: '<script type="module" src="/src/studio.js"></script>',
  });
}

export function renderPricing(lang) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `
<div style="text-align:center;padding:38px 0 8px">
  <h1>${zh ? '简单直白的一次买断定价' : 'One honest flat price — zero renewals'}</h1>
  <p class="lead" style="margin:0 auto">${zh ? `所有网页工具均不超过 $20。使用优惠码 ${SITE.promoCode} 实付 $${SITE.promoPriceUsd}。` : `Pay once, keep forever. Apply ${SITE.promoCode} for $${SITE.promoPriceUsd} at checkout.`}</p>
</div>
<div class="pricing-grid">
  <div class="wa-card">
    <h3>${zh ? '免费体验版' : 'Free'}</h3>
    <div class="price-num">$0</div>
    <p class="muted-note" style="margin-bottom:16px">${zh ? '无需注册即可生成链接并测算利润。' : 'Full interactive builder with zero signup.'}</p>
    <ul>
      <li>${zh ? 'E.164 号码与 wa.me 下单链接生成器' : 'E.164 phone & wa.me link builder'}</li>
      <li>${zh ? 'WA01–WA10 核查与三年费用表' : 'WA01–WA10 checks & 3-year cost matrix'}</li>
      <li>${zh ? '最多 20 行 CSV 预览' : 'Up to 20-row CSV preview'}</li>
      <li>${zh ? '低于 2 KB 按钮卡与 JSON 导出' : '<2 KB HTML card & JSON bundle export'}</li>
    </ul>
    <a class="btn" href="${base}/app" style="margin-top:12px">${zh ? '立即免费使用' : 'Open Free App'}</a>
  </div>
  <div class="wa-card">
    <div class="wa-head"><h3 style="margin:0">ChatBench Pro</h3><span class="pill-badge is-ok">${zh ? '一次买断' : 'ONE-TIME'}</span></div>
    <div class="price-num">$${SITE.priceUsd}</div>
    <p class="muted-note" style="margin-bottom:16px">${zh ? `优惠码 ${SITE.promoCode} 折后 $${SITE.promoPriceUsd} · 永久可用` : `With ${SITE.promoCode}: $${SITE.promoPriceUsd} · yours forever`}</p>
    <ul>
      <li>${zh ? '解锁最多 5,000 行浏览器本地 CSV 审核' : 'Up to 5,000-row browser RAM CSV audit'}</li>
      <li>${zh ? '防公式转义 + UTF-8 BOM 安全导出' : 'Formula-safe UTF-8 BOM CSV export'}</li>
      <li>${zh ? '90 天可撤回只读脱敏简报链接' : '90-day revocable read-only share briefs'}</li>
      <li>${zh ? '多店无限次使用，无按店月费' : 'Unlimited stores, zero per-domain renewals'}</li>
    </ul>
    <div class="btn-row" style="margin-top:12px">
      <button type="button" class="btn btn-pri" data-checkout-pro>${zh ? '立即购买 ($19 买断)' : 'Buy Pro ($19 once)'}</button>
      <button type="button" class="btn" data-auth-login>${zh ? 'Google 登录' : 'Google sign-in'}</button>
    </div>
  </div>
</div>`;
  return layout({
    lang,
    title: zh ? '定价（$19 一次买断）' : 'Pricing ($19 One-Time)',
    desc: zh ? 'ChatBench Pro 一次买断 $19，解锁 5,000 行本地审核与 90 天简报。' : 'ChatBench Pro costs $19 one-time for 5,000-row local WhatsApp CSV auditing and 90-day revocable briefs.',
    path: `${base}/pricing`,
    body,
  });
}

export function renderGuidesIndex(lang, guides) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const body = `<div style="padding:36px 0 18px"><h1>${zh ? 'WhatsApp 接单与合规实用指南' : 'WhatsApp Order & Compliance Guides'}</h1></div><div class="guide-grid">${guides.map((g) => `<a class="guide-card" href="${base}/guides/${g.slug}"><h3>${esc(zh ? g.titleZh : g.titleEn)}</h3><p>${esc(zh ? g.descZh : g.descEn)}</p></a>`).join('')}</div>`;
  return layout({
    lang,
    title: zh ? '指南目录' : 'Guides',
    desc: zh ? '涵盖 wa.me 下单利润核算、E.164 号码格式、CSV 隐私审核、三年成本对比与零脚本按钮卡。' : 'Five deep guides on wa.me link math, E.164 syntax, consent CSV audits, app costs, and <2 KB button cards.',
    path: `${base}/guides`,
    body,
  });
}

export function renderGuide(lang, g) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const title = zh ? g.titleZh : g.titleEn;
  const desc = zh ? g.descZh : g.descEn;
  const faqs = zh ? g.faqsZh : g.faqsEn;
  const htmlBody = zh ? g.htmlZh : g.htmlEn;
  const jsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description: desc,
      publisher: { '@type': 'Organization', name: SITE.name, url: SITE.origin },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ]);
  const body = `<div class="article-wrap">
  <p style="margin:0 0 10px"><a href="${base}/guides">← ${zh ? '返回指南目录' : 'All Guides'}</a></p>
  <h1>${esc(title)}</h1>
  <article>
    ${htmlBody}
    <h2>${zh ? '常见问题' : 'Frequently Asked Questions'}</h2>
    ${faqs.map(([q, a]) => `<details open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
  </article>
  <div class="wa-card" style="margin-top:24px;text-align:center">
    <h3>${zh ? '在浏览器本地试算您的接单链接与利润' : 'Test your own wa.me links & margins locally'}</h3>
    <div class="btn-row" style="justify-content:center;margin-top:12px">
      <a class="btn btn-pri" href="${base}/app">${zh ? '打开工作台' : 'Open Workbench'}</a>
      <a class="btn" href="${base}/pricing">${zh ? '查看定价 ($19)' : 'Pricing ($19 once)'}</a>
    </div>
  </div>
</div>`;
  return layout({ lang, title, desc, path: `${base}/guides/${g.slug}`, body, jsonLd });
}

export function renderLegal(lang, kind) {
  const zh = lang === 'zh';
  const base = zh ? '/zh' : '';
  const isPriv = kind === 'privacy';
  const title = isPriv ? (zh ? '隐私说明' : 'Privacy Policy') : (zh ? '使用条款' : 'Terms of Service');
  const text = isPriv
    ? (zh ? '所有电话号码、预填消息与 CSV 文件均只在您的浏览器本地内存运算，绝不上传至远程服务器。仅当您主动点击“生成 90 天简报”时，脱敏汇总数据才会写入安全数据库并支持随时撤回。' : 'All phone numbers, message drafts, and CSV files stay strictly inside your browser RAM and never upload to our servers. Only redacted summary metrics are saved if you explicitly create a revocable 90-day brief.')
    : (zh ? 'ChatBench 是独立的链接格式与利润估算工具，与 WhatsApp 或 Meta 无任何隶属关系，不发送任何真实消息，请勿在聊天中收取银行卡号。' : 'ChatBench is an independent link builder and planning utility not affiliated with WhatsApp or Meta. It sends zero live messages and certifies no TCPA, GDPR, or Meta policy compliance.');
  return layout({ lang, title, desc: title, path: `${base}/${kind}`, body: `<div class="article-wrap"><h1>${title}</h1><p>${text}</p><p>${zh ? '联系邮箱：' : 'Support: '}<a href="mailto:${SITE.email}">${SITE.email}</a></p></div>` });
}

export function renderShareView(lang) {
  const zh = lang === 'zh';
  const body = `<div class="article-wrap"><div class="wa-card" id="share-card"><h1>${zh ? '正在加载接单简报…' : 'Loading WhatsApp Order Brief…'}</h1><p class="muted-note" id="share-body"></p></div></div>`;
  const script = `<script type="module">
const t = new URLSearchParams(location.search).get('t') || '';
const el = document.getElementById('share-card');
if (!t) { el.innerHTML = '<h1>${zh ? '缺少简报令牌' : 'Missing brief token'}</h1>'; }
else {
  fetch('/api/shares/view?t=' + encodeURIComponent(t)).then(r => r.json()).then(d => {
    if (!d.ok) { el.innerHTML = '<h1>${zh ? '简报已失效或已撤回' : 'Brief expired or revoked'}</h1>'; return; }
    const p = d.payload || {};
    el.innerHTML = '<h1>' + (d.title || 'Brief') + '</h1><p class="muted-note">' + (d.teamLabel || '') + '</p><div class="kpi-tray-2"><div class="kpi-cell"><div class="kpi-lbl">NET PROFIT</div><div class="kpi-val">$' + Number(p.netProfit || 0).toLocaleString() + '</div></div><div class="kpi-cell"><div class="kpi-lbl">ORDERS</div><div class="kpi-val">' + (p.monthlyOrders ?? 0) + '</div></div></div><p class="muted-note">${zh ? '仅作规划估算参考，不含客户号码或内部成本。' : 'Planning estimate only — zero phone numbers or internal COGS.'}</p>';
  }).catch(() => { el.innerHTML = '<h1>${zh ? '加载失败' : 'Failed to load brief'}</h1>'; });
}
</script>`;
  return layout({ lang, title: zh ? '只读简报' : 'Read-Only Brief', desc: 'Revocable 90-day chat commerce brief', path: `${zh ? '/zh' : ''}/share`, body, script });
}
