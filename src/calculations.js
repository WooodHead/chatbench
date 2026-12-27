/**
 * ChatBench 核心计算引擎：E.164 号码校验、wa.me 预填链接生成、客服人工利润核算、
 * 5,000 行 CSV 本地体检、低于 2 KB 零脚本按钮卡片、JSON 导出与 WA01–WA10 核查。
 */
const PII_RE = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|\b(?:\d[ -]?){13,16}\b|\bcvv\b/i;
const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;
const NUMERIC_RE = /^-?\d+(?:\.\d+)?$/;

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function normalizeE164(raw) {
  const digits = String(raw || '').replace(/[^\d]/g, '');
  const valid = /^[1-9]\d{6,14}$/.test(digits);
  return {
    digits,
    display: digits ? `+${digits}` : '',
    valid,
  };
}

export function buildWaMeLink(spec) {
  const ph = normalizeE164(spec.phone);
  const qty = Math.max(1, Math.round(Number(spec.quantity) || 1));
  const prod = String(spec.productName || 'Order inquiry').trim();
  const note = String(spec.noteText || '').trim();
  const biz = String(spec.businessName || '').trim();
  const messageText = [
    biz ? `Hi ${biz},` : 'Hi,',
    `I would like to order ${qty}x ${prod}.`,
    note ? `Note: ${note}` : '',
  ].filter(Boolean).join(' ');
  const encoded = encodeURIComponent(messageText);
  const url = `https://wa.me/${ph.digits || '0'}?text=${encoded}`;
  return {
    url,
    encodedLen: url.length,
    messageText,
    validPhone: ph.valid,
    displayPhone: ph.display,
  };
}

export function evaluateChatCommerce(spec) {
  const orders = Math.max(1, Number(spec.monthlyOrders) || 0);
  const aov = Math.max(1, Number(spec.avgOrderUsd) || 0);
  const gmFrac = Math.min(0.95, Math.max(0.05, (Number(spec.grossMarginPct) || 0) / 100));
  const mins = Math.max(0, Number(spec.handleMinutes) || 0);
  const wage = Math.max(0, Number(spec.hourlyWageUsd) || 0);
  const templateFee = Math.max(0, Number(spec.templateFeeUsd) || 0);

  const grossRev = orders * aov;
  const grossProfit = grossRev * gmFrac;
  const laborCost = orders * (mins / 60) * wage;
  const msgFees = orders * templateFee;
  const netProfit = grossProfit - laborCost - msgFees;
  const netPerOrder = netProfit / orders;
  const link = buildWaMeLink(spec);

  return {
    link,
    grossRev: Math.round(grossRev),
    grossProfit: Math.round(grossProfit),
    laborCost: Math.round(laborCost),
    msgFees: Math.round(msgFees * 100) / 100,
    netProfit: Math.round(netProfit),
    netPerOrder: Math.round(netPerOrder * 100) / 100,
    netMarginPct: grossRev > 0 ? Math.round((netProfit / grossRev) * 1000) / 10 : 0,
  };
}

export function parseRfc4180Csv(text) {
  const rows = [];
  let row = [];
  let cur = '';
  let inQ = false;
  const s = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (inQ) {
      if (ch === '"' && s[i + 1] === '"') { cur += '"'; i += 1; }
      else if (ch === '"') inQ = false;
      else cur += ch;
    } else if (ch === '"') inQ = true;
    else if (ch === ',') { row.push(cur); cur = ''; }
    else if (ch === '\n') {
      row.push(cur);
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
      cur = '';
    } else cur += ch;
  }
  row.push(cur);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}

export function auditChatCsv(csvText, options = {}) {
  const maxRows = Number(options.maxRows) || 5000;
  const all = parseRfc4180Csv(csvText);
  if (all.length < 2) return { headers: [], rows: [], totalRows: 0, issueRows: 0, formulaCount: 0, piiCount: 0, cleanPct: 100, truncated: false };
  const headers = all[0].map((h) => h.trim().toLowerCase());
  const dataRows = all.slice(1);
  const truncated = dataRows.length > maxRows;
  const slice = dataRows.slice(0, maxRows);
  const idx = (name) => headers.indexOf(name);
  const seenIds = new Set();
  const rows = [];
  let issueRows = 0;
  let formulaCount = 0;
  let piiCount = 0;

  for (let r = 0; r < slice.length; r += 1) {
    const cols = slice[r];
    const flags = [];
    const get = (name) => {
      const i = idx(name);
      return i >= 0 ? String(cols[i] ?? '').trim() : '';
    };
    const rowId = get('row_id');
    const label = get('sku_or_label');
    const phone = get('e164_phone');
    const prefill = get('prefill_text');
    const consent = get('consent_status').toLowerCase();
    const orderVal = Number(get('order_value')) || 0;
    const note = get('note');

    const isFormulaCell = (c, ci) => {
      const t = String(c ?? '').trim();
      if (!t || NUMERIC_RE.test(t) || !FORMULA_PREFIX_RE.test(t)) return false;
      if (headers[ci] === 'e164_phone' && /^\+[1-9]\d{6,14}$/.test(t)) return false;
      return true;
    };
    if (cols.some(isFormulaCell)) {
      flags.push('FORMULA_RISK');
      formulaCount += 1;
    }
    if (!rowId || !label || !phone || !consent) flags.push('MISSING_FIELD');
    const ph = normalizeE164(phone);
    if (phone && !ph.valid) flags.push('INVALID_E164_PHONE');
    if (rowId && seenIds.has(rowId)) flags.push('DUPLICATE_ROW');
    if (rowId) seenIds.add(rowId);
    if (consent && consent !== 'opted_in' && consent !== 'yes' && consent !== 'true') flags.push('UNCONSENTED_BROADCAST');
    const urlLen = `https://wa.me/${ph.digits || '0'}?text=${encodeURIComponent(prefill)}`.length;
    if (urlLen > 2000) flags.push('URL_OVER_2000_CHARS');
    if (PII_RE.test(prefill) || PII_RE.test(note)) {
      flags.push('SENSITIVE_PII_OR_CARD');
      piiCount += 1;
    }

    if (flags.length > 0) issueRows += 1;
    rows.push({
      rowNum: r + 1,
      rowId,
      label,
      phone: ph.display || phone,
      orderValue: orderVal,
      consent,
      urlLen,
      flags,
    });
  }

  return {
    headers,
    rows,
    totalRows: rows.length,
    issueRows,
    formulaCount,
    piiCount,
    cleanPct: rows.length > 0 ? Math.round(((rows.length - issueRows) / rows.length) * 100) : 100,
    truncated,
  };
}

export function exportSafeCsv(csvText) {
  const rows = parseRfc4180Csv(csvText);
  const esc = (cell) => {
    let s = String(cell ?? '');
    const t = s.trim();
    if (t && !NUMERIC_RE.test(t) && FORMULA_PREFIX_RE.test(t)) s = `'${s}`;
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  return '\uFEFF' + rows.map((r) => r.map(esc).join(',')).join('\r\n');
}

export function renderChatButtonCardHtml(spec, evalRes) {
  const label = escapeHtml(spec.productName || 'Order on WhatsApp');
  const biz = escapeHtml(spec.businessName || 'Store');
  const href = escapeHtml(evalRes.link.url);
  return `<section class="wac"><style>.wac{font:12px/1.4 -apple-system,Segoe UI,sans-serif;color:#122119;max-width:340px;padding:14px;border:1px solid #d2e0d7;background:#fff;border-radius:10px}.wac .h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}.wac strong{font-size:14px;color:#0f6e4a}.wac p{margin:0 0 10px;color:#465b4f}.wac a{display:inline-block;padding:8px 14px;border-radius:7px;background:#0f6e4a;color:#fff;font-weight:700;text-decoration:none}.wac .d{margin:10px 0 0;font-size:10px;color:#465b4f}</style><div class="h"><strong>${biz}</strong><span>${label}</span></div><p>Tap to open a pre-filled WhatsApp order draft. Never send payment card numbers inside chat.</p><a href="${href}" target="_blank" rel="noopener">Message on WhatsApp →</a><p class="d">Independent link helper; not affiliated with Meta or WhatsApp.</p></section>`;
}

export function renderChatConfigJson(spec, evalRes) {
  return JSON.stringify({
    schemaVersion: '1.0',
    tool: 'ChatBench',
    businessName: spec.businessName || '',
    e164Phone: evalRes.link.displayPhone,
    productName: spec.productName || '',
    quantity: Number(spec.quantity) || 1,
    waMeUrl: evalRes.link.url,
    encodedLength: evalRes.link.encodedLen,
    projectedNetProfitMonthlyUsd: evalRes.netProfit,
    disclaimer: 'Independent link builder only; not affiliated with WhatsApp or Meta; sends zero live messages; never request payment card numbers inside chat.',
  }, null, 2);
}

export function runChatChecks(spec, evalRes, csvAudit, cardHtml) {
  const bytes = new TextEncoder().encode(cardHtml || '').length;
  return [
    { id: 'WA01', pass: evalRes.link.validPhone, labelEn: `E.164 phone syntax valid (${evalRes.link.displayPhone || 'invalid'})`, labelZh: `E.164 国际号码格式有效（${evalRes.link.displayPhone || '无效'}）` },
    { id: 'WA02', pass: evalRes.link.encodedLen <= 2000, labelEn: `wa.me URL under 2,000 chars (${evalRes.link.encodedLen})`, labelZh: `wa.me 链接长度 ≤ 2,000 字符（${evalRes.link.encodedLen}）` },
    { id: 'WA03', pass: !PII_RE.test(evalRes.link.messageText), labelEn: 'Zero emails or card numbers inside pre-filled text', labelZh: '预填消息无邮箱、卡号或 CVV 字样' },
    { id: 'WA04', pass: evalRes.netProfit > 0, labelEn: `Monthly chat net profit positive ($${evalRes.netProfit})`, labelZh: `扣除人工与消息费后月净利为正（$${evalRes.netProfit}）` },
    { id: 'WA05', pass: Number(spec.handleMinutes) <= 20, labelEn: `Reply time per order <= 20 min (${spec.handleMinutes}m)`, labelZh: `单笔客服时长 ≤ 20 分钟（${spec.handleMinutes}m）` },
    { id: 'WA06', pass: Number(spec.consentPct) >= 80, labelEn: `Opt-in consent ratio >= 80% (${spec.consentPct}%)`, labelZh: `订阅同意比例 ≥ 80%（${spec.consentPct}%）` },
    { id: 'WA07', pass: (csvAudit?.piiCount || 0) === 0, labelEn: 'Zero emails or PAN digits in CSV audit', labelZh: 'CSV 审核零邮箱与卡号残留' },
    { id: 'WA08', pass: bytes > 0 && bytes < 2048, labelEn: `Zero-JS button card under 2 KB (${bytes} B)`, labelZh: `零脚本按钮卡小于 2 KB（${bytes} B）` },
    { id: 'WA09', pass: (csvAudit?.issueRows || 0) === 0, labelEn: 'Contact/order CSV clean (0 anomalies)', labelZh: '联系与订单表审核 0 异常' },
    { id: 'WA10', pass: Boolean(spec.attachNotice), labelEn: 'Non-Meta & no-card-in-chat disclaimer attached', labelZh: '已附带非 Meta 关联与禁发卡号提醒' },
  ];
}

export function buildCostMatrix() {
  return [
    { name: 'WhatsApp & Chat Buttons: Chaty', billing: '$15 / store / mo', stores1: 540, stores3: 1620, stores5: 2700, stores10: 5400 },
    { name: 'WhatsApp Marketing (Wix)', billing: '$9.90 / store / mo', stores1: 356, stores3: 1069, stores5: 1782, stores10: 3564 },
    { name: 'Ctx: WhatsApp Chat + Marketing', billing: '$8.99 / store / mo', stores1: 324, stores3: 971, stores5: 1618, stores10: 3236 },
    { name: 'WhatsApp (Wix)', billing: '$7.50 / store / mo', stores1: 270, stores3: 810, stores5: 1350, stores10: 2700 },
    { name: 'Woo Order on WhatsApp', billing: '$49 / store / yr', stores1: 147, stores3: 441, stores5: 735, stores10: 1470 },
    { name: 'ChatBench Pro', billing: '$19 one-time', stores1: 19, stores3: 19, stores5: 19, stores10: 19 },
  ];
}
