import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeE164,
  buildWaMeLink,
  evaluateChatCommerce,
  auditChatCsv,
  exportSafeCsv,
  renderChatButtonCardHtml,
  renderChatConfigJson,
  runChatChecks,
  buildCostMatrix,
} from '../src/calculations.js';
import { PRESETS, CLEAN_CSV, ISSUE_CSV } from '../src/presets.js';

test('normalizeE164 strips formatting and rejects short strings', () => {
  assert.deepEqual(normalizeE164('+1 (415) 555-0194'), { digits: '14155550194', display: '+14155550194', valid: true });
  assert.equal(normalizeE164('00123').valid, false);
});

test('buildWaMeLink encodes clean wa.me URL within 2000 chars', () => {
  const link = buildWaMeLink(PRESETS[0]);
  assert.ok(link.url.startsWith('https://wa.me/14155550194?text='));
  assert.equal(link.validPhone, true);
  assert.ok(link.encodedLen < 400);
});

test('evaluateChatCommerce deducts support labor and template fees', () => {
  const res = evaluateChatCommerce(PRESETS[0]);
  assert.ok(res.grossRev > res.grossProfit);
  assert.ok(res.laborCost > 0);
  assert.ok(res.netProfit > 0);
  assert.ok(res.netMarginPct > 30 && res.netMarginPct < 60);
});

test('auditChatCsv flags all 7 WhatsApp CSV hygiene defects', () => {
  const audit = auditChatCsv(ISSUE_CSV, { maxRows: 5000 });
  const allFlags = new Set(audit.rows.flatMap((r) => r.flags));
  for (const flag of [
    'FORMULA_RISK',
    'MISSING_FIELD',
    'INVALID_E164_PHONE',
    'DUPLICATE_ROW',
    'UNCONSENTED_BROADCAST',
    'URL_OVER_2000_CHARS',
    'SENSITIVE_PII_OR_CARD',
  ]) {
    assert.ok(allFlags.has(flag), `Missing flag ${flag}`);
  }
  assert.ok(audit.formulaCount >= 1);
  assert.ok(audit.piiCount >= 1);
});

test('exportSafeCsv adds UTF-8 BOM and neutralizes formula prefix', () => {
  const out = exportSafeCsv(ISSUE_CSV);
  assert.ok(out.startsWith('\uFEFF'));
  assert.ok(out.includes("'=CMD|calc"));
});

test('renderChatButtonCardHtml stays under 2048 bytes, zero script, escapes HTML', () => {
  const spec = { ...PRESETS[0], productName: '<Cake & Tart>' };
  const evalRes = evaluateChatCommerce(spec);
  const html = renderChatButtonCardHtml(spec, evalRes);
  const bytes = new TextEncoder().encode(html).length;
  assert.ok(bytes < 2048, `Card too large: ${bytes} B`);
  assert.ok(!html.includes('<script'));
  assert.ok(html.includes('&lt;Cake &amp; Tart&gt;'));
  assert.ok(html.includes('not affiliated with Meta'));
});

test('runChatChecks passes 10/10 on clean preset and buildCostMatrix saves $5,381 vs Chaty', () => {
  const evalRes = evaluateChatCommerce(PRESETS[0]);
  const audit = auditChatCsv(CLEAN_CSV, { maxRows: 5000 });
  const card = renderChatButtonCardHtml(PRESETS[0], evalRes);
  const checks = runChatChecks(PRESETS[0], evalRes, audit, card);
  assert.equal(checks.length, 10);
  assert.equal(checks.filter((c) => c.pass).length, 10);

  const cfg = JSON.parse(renderChatConfigJson(PRESETS[0], evalRes));
  assert.equal(cfg.tool, 'ChatBench');
  const matrix = buildCostMatrix();
  assert.equal(matrix[0].stores10 - matrix[matrix.length - 1].stores10, 5381);
});
