/**
 * ChatBench 首页交互：顶部编辑报头 + 实时 wa.me 下单链接与气泡预览指令条。
 */
import { PRESETS } from './presets.js';
import { evaluateChatCommerce } from './calculations.js';

let current = structuredClone(PRESETS[0]);
const zh = document.documentElement.lang.startsWith('zh');

function fmtMoney(n) {
  return (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString();
}

function renderHero() {
  const res = evaluateChatCommerce(current);
  const el = (id) => document.getElementById(id);
  if (el('wa-url-out')) el('wa-url-out').value = res.link.url;
  if (el('wa-len-badge')) {
    el('wa-len-badge').textContent = `${res.link.encodedLen} / 2000`;
    el('wa-len-badge').className = `pill-badge ${res.link.encodedLen <= 2000 && res.link.validPhone ? 'is-ok' : 'is-bad'}`;
  }
  if (el('wa-bubble-text')) el('wa-bubble-text').textContent = res.link.messageText;
  if (el('wa-phone-meta')) {
    el('wa-phone-meta').textContent = res.link.validPhone
      ? (zh ? `已规范号码：${res.link.displayPhone}` : `Valid E.164: ${res.link.displayPhone}`)
      : (zh ? '号码需为 7–15 位国际数字' : 'Enter 7–15 digit international phone');
  }
  if (el('hk-profit')) el('hk-profit').textContent = fmtMoney(res.netProfit);
  if (el('hk-labor')) el('hk-labor').textContent = fmtMoney(res.laborCost);
  if (el('hk-margin')) el('hk-margin').textContent = `${res.netMarginPct}%`;
}

function syncInputs() {
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.value = String(v); };
  set('h-phone', current.phone);
  set('h-prod', current.productName);
  set('h-qty', current.quantity);
  set('h-note', current.noteText);
}

function wire() {
  document.querySelectorAll('[data-hero-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = PRESETS.find((x) => x.id === btn.dataset.heroPreset);
      if (!p) return;
      current = structuredClone(p);
      document.querySelectorAll('[data-hero-preset]').forEach((b) => b.classList.toggle('is-on', b === btn));
      syncInputs();
      renderHero();
    });
  });
  const bind = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { fn(el.value); renderHero(); });
  };
  bind('h-phone', (v) => { current.phone = v; });
  bind('h-prod', (v) => { current.productName = v; });
  bind('h-qty', (v) => { current.quantity = Math.max(1, Number(v) || 1); });
  bind('h-note', (v) => { current.noteText = v; });
  document.getElementById('btn-hero-copy')?.addEventListener('click', async () => {
    const txt = document.getElementById('wa-url-out')?.value || '';
    await navigator.clipboard?.writeText(txt);
    const b = document.getElementById('btn-hero-copy');
    if (b) b.textContent = zh ? '已复制链接' : 'Copied URL';
  });
  syncInputs();
  renderHero();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
else wire();
