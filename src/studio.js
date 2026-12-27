/**
 * ChatBench 四页签工作台交互：链接与人工利润测算、WA01–WA10 与成本表、
 * 5,000 行 CSV 本地体检、低于 2 KB 零脚本按钮卡片与 90 天只读简报。
 */
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from './presets.js';
import {
  evaluateChatCommerce,
  auditChatCsv,
  exportSafeCsv,
  renderChatButtonCardHtml,
  renderChatConfigJson,
  runChatChecks,
  buildCostMatrix,
  escapeHtml,
} from './calculations.js';
import { fetchAccountState, startCheckout, redirectToGoogleLogin } from './login.js';
import { SITE } from './identity.js';

const zh = document.documentElement.lang.startsWith('zh');
let state = structuredClone(PRESETS[0]);
let account = { signedIn: false, pro: false, token: '' };

function fmtMoney(n) {
  return (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString();
}

function getCsvText() {
  const el = document.getElementById('csv-input');
  return el ? el.value : CLEAN_CSV;
}

function renderAll() {
  const evalRes = evaluateChatCommerce(state);
  const maxRows = account.pro ? SITE.proMaxRows : SITE.freeMaxRows;
  const csvAudit = auditChatCsv(getCsvText(), { maxRows });
  const cardHtml = renderChatButtonCardHtml(state, evalRes);
  const jsonText = renderChatConfigJson(state, evalRes);
  const checks = runChatChecks(state, evalRes, csvAudit, cardHtml);
  const cardBytes = new TextEncoder().encode(cardHtml).length;

  const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  setTxt('sum-profit', fmtMoney(evalRes.netProfit));
  setTxt('sum-per-order', fmtMoney(evalRes.netPerOrder));
  setTxt('sum-labor', fmtMoney(evalRes.laborCost));
  setTxt('sum-margin', `${evalRes.netMarginPct}%`);
  setTxt('sum-bubble', evalRes.link.messageText);
  const urlEl = document.getElementById('sum-url');
  if (urlEl) urlEl.value = evalRes.link.url;
  const badge = document.getElementById('sum-badge');
  if (badge) {
    badge.textContent = evalRes.netProfit > 0 && evalRes.link.validPhone ? (zh ? '盈利且有效' : 'VALID & PROFITABLE') : (zh ? '待检查' : 'CHECK INPUTS');
    badge.className = `pill-badge ${evalRes.netProfit > 0 && evalRes.link.validPhone ? 'is-ok' : 'is-warn'}`;
  }

  // Tab 2: WA01-WA10 + Cost Matrix
  const passCount = checks.filter((c) => c.pass).length;
  setTxt('qa-summary', `${passCount}/10 (${Math.round(passCount * 10)}%)`);
  const qaList = document.getElementById('qa-list');
  if (qaList) {
    qaList.innerHTML = checks.map((c) => `
      <div class="wa-check-row">
        <span class="wa-check-id">${c.id}</span>
        <span class="wa-check-lbl">${escapeHtml(zh ? c.labelZh : c.labelEn)}</span>
        <span class="pill-badge ${c.pass ? 'is-ok' : 'is-warn'}">${c.pass ? (zh ? '通过' : 'PASS') : (zh ? '待调' : 'WARN')}</span>
      </div>`).join('');
  }
  const costBody = document.getElementById('cost-body');
  if (costBody) {
    costBody.innerHTML = buildCostMatrix().map((row, i, arr) => {
      const cls = i === arr.length - 1 ? ' class="is-us"' : '';
      return `<tr${cls}><td>${escapeHtml(row.name)}</td><td>${escapeHtml(row.billing)}</td><td>$${row.stores1.toLocaleString()}</td><td>$${row.stores3.toLocaleString()}</td><td>$${row.stores5.toLocaleString()}</td><td>$${row.stores10.toLocaleString()}</td></tr>`;
    }).join('');
  }

  // Tab 3: CSV Audit
  setTxt('csv-rows', String(csvAudit.totalRows));
  setTxt('csv-issues', String(csvAudit.issueRows));
  setTxt('csv-formula', String(csvAudit.formulaCount));
  setTxt('csv-clean', `${csvAudit.cleanPct}%`);
  const tbody = document.getElementById('csv-tbody');
  if (tbody) {
    tbody.innerHTML = csvAudit.rows.slice(0, 60).map((r) => `
      <tr>
        <td>${r.rowNum}</td>
        <td><strong>${escapeHtml(r.rowId || '—')}</strong></td>
        <td>${escapeHtml(r.phone || '—')}</td>
        <td>${escapeHtml(r.consent || '—')}</td>
        <td>${r.urlLen}</td>
        <td>${r.flags.length ? r.flags.map((f) => `<span class="pill-badge is-bad">${escapeHtml(f)}</span>`).join(' ') : `<span class="pill-badge is-ok">${zh ? '正常' : 'OK'}</span>`}</td>
      </tr>`).join('');
  }
  const truncEl = document.getElementById('csv-trunc');
  if (truncEl) {
    truncEl.textContent = csvAudit.truncated
      ? (zh ? `当前免费版仅预览前 ${maxRows} 行，升级 $19 一次买断解锁 5,000 行审核。` : `Preview capped at ${maxRows} rows on Free. Upgrade ($19 once) for 5,000 rows.`)
      : '';
  }

  // Tab 4: Card & JSON
  const bEl = document.getElementById('card-bytes');
  if (bEl) {
    bEl.textContent = `${cardBytes} B`;
    bEl.className = `pill-badge ${cardBytes < 2048 ? 'is-ok' : 'is-bad'}`;
  }
  const prevEl = document.getElementById('card-preview');
  if (prevEl) prevEl.innerHTML = cardHtml;
  const htmlBox = document.getElementById('card-html-box');
  if (htmlBox) htmlBox.value = cardHtml;
  const jsonBox = document.getElementById('json-box');
  if (jsonBox) jsonBox.value = jsonText;
}

function fillInputs() {
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.value = String(v); };
  set('in-biz', state.businessName);
  set('in-phone', state.phone);
  set('in-prod', state.productName);
  set('in-qty', state.quantity);
  set('in-note', state.noteText);
  set('in-orders', state.monthlyOrders);
  set('in-aov', state.avgOrderUsd);
  set('in-gm', state.grossMarginPct);
  set('in-mins', state.handleMinutes);
  set('in-wage', state.hourlyWageUsd);
  set('in-fee', state.templateFeeUsd);
  set('in-consent', state.consentPct);
  const cb = document.getElementById('in-notice');
  if (cb) cb.checked = Boolean(state.attachNotice);
}

function downloadBlob(name, content, type) {
  const a = document.createElement('a');
  const url = URL.createObjectURL(new Blob([content], { type }));
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function switchTab(tab) {
  document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-on', b.dataset.tab === tab));
  document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== tab; });
  renderAll();
}

async function createShareBrief() {
  if (!account.signedIn) { redirectToGoogleLogin(zh ? '/zh/app' : '/app'); return; }
  if (!account.pro) { startCheckout(document.getElementById('btn-create-share')); return; }
  const evalRes = evaluateChatCommerce(state);
  const res = await fetch('/api/shares', {
    method: 'POST',
    headers: { Authorization: `Bearer ${account.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: `${state.businessName} · ${state.productName}`,
      teamLabel: zh ? '聊天接单与运营' : 'Chat Sales & Ops',
      payload: {
        businessName: state.businessName,
        monthlyOrders: state.monthlyOrders,
        netProfit: evalRes.netProfit,
        netMarginPct: evalRes.netMarginPct,
        encodedLen: evalRes.link.encodedLen,
      },
    }),
  });
  const data = await res.json().catch(() => null);
  const out = document.getElementById('share-result');
  if (res.ok && data?.shareUrl) {
    if (out) out.innerHTML = `${zh ? '已生成 90 天只读简报：' : '90-day read-only brief ready: '}<a href="${escapeHtml(data.shareUrl)}" target="_blank" rel="noopener">${escapeHtml(data.shareUrl)}</a>`;
  } else if (out) {
    out.textContent = zh ? '暂时无法生成链接，请稍后再试。' : 'Could not create share link right now.';
  }
}

async function init() {
  const csvEl = document.getElementById('csv-input');
  if (csvEl) csvEl.value = CLEAN_CSV;

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PRESETS.find((x) => x.id === btn.dataset.preset);
      if (!p) return;
      state = structuredClone(p);
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('is-on', b === btn));
      fillInputs();
      renderAll();
    });
  });

  const bind = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { fn(el); renderAll(); });
  };
  bind('in-biz', (e) => { state.businessName = e.value; });
  bind('in-phone', (e) => { state.phone = e.value; });
  bind('in-prod', (e) => { state.productName = e.value; });
  bind('in-qty', (e) => { state.quantity = Math.max(1, Number(e.value) || 1); });
  bind('in-note', (e) => { state.noteText = e.value; });
  bind('in-orders', (e) => { state.monthlyOrders = Number(e.value); });
  bind('in-aov', (e) => { state.avgOrderUsd = Number(e.value); });
  bind('in-gm', (e) => { state.grossMarginPct = Number(e.value); });
  bind('in-mins', (e) => { state.handleMinutes = Number(e.value); });
  bind('in-wage', (e) => { state.hourlyWageUsd = Number(e.value); });
  bind('in-fee', (e) => { state.templateFeeUsd = Number(e.value); });
  bind('in-consent', (e) => { state.consentPct = Number(e.value); });
  bind('in-notice', (e) => { state.attachNotice = Boolean(e.checked); });
  if (csvEl) csvEl.addEventListener('input', renderAll);

  document.getElementById('btn-load-clean')?.addEventListener('click', () => { if (csvEl) { csvEl.value = CLEAN_CSV; renderAll(); } });
  document.getElementById('btn-load-issue')?.addEventListener('click', () => { if (csvEl) { csvEl.value = ISSUE_CSV; renderAll(); } });
  document.getElementById('btn-file-csv')?.addEventListener('click', () => document.getElementById('csv-file')?.click());
  document.getElementById('csv-file')?.addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f || !csvEl) return;
    csvEl.value = await f.text();
    renderAll();
  });
  document.getElementById('btn-export-csv')?.addEventListener('click', () => {
    if (!account.pro) { startCheckout(document.getElementById('btn-export-csv')); return; }
    downloadBlob('chatbench-safe-export.csv', exportSafeCsv(getCsvText()), 'text/csv;charset=utf-8');
  });
  document.getElementById('btn-copy-html')?.addEventListener('click', async () => {
    await navigator.clipboard?.writeText(document.getElementById('card-html-box')?.value || '');
    const b = document.getElementById('btn-copy-html');
    if (b) b.textContent = zh ? '已复制 HTML' : 'Copied HTML';
  });
  document.getElementById('btn-copy-json')?.addEventListener('click', async () => {
    await navigator.clipboard?.writeText(document.getElementById('json-box')?.value || '');
    const b = document.getElementById('btn-copy-json');
    if (b) b.textContent = zh ? '已复制 JSON' : 'Copied JSON';
  });
  document.getElementById('btn-dl-json')?.addEventListener('click', () => {
    downloadBlob('chatbench-wa-config.json', document.getElementById('json-box')?.value || '{}', 'application/json;charset=utf-8');
  });
  document.getElementById('btn-create-share')?.addEventListener('click', createShareBrief);

  fillInputs();
  renderAll();

  account = await fetchAccountState();
  const planBadge = document.getElementById('plan-badge');
  if (planBadge) {
    planBadge.textContent = account.pro
      ? (zh ? 'Pro · 5,000 行已解锁' : 'Pro · 5,000 rows active')
      : (zh ? '免费 · 上限 20 行' : 'Free · 20-row cap');
  }
  const topLogin = document.getElementById('top-login');
  if (topLogin && account.signedIn && account.user?.email) {
    topLogin.textContent = account.user.email.split('@')[0];
  }
  if (account.pro) renderAll();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
