export default {
  slug: 'bulk-5000-row-whatsapp-order-csv-audit-consent-and-pii-guide',
  titleEn: 'Bulk 5,000-Row WhatsApp Order CSV Audit: Consent, E.164 & PII Hygiene (2026)',
  titleZh: '5,000 行 WhatsApp 接单 CSV 本地审核指南：同意状态、号码与隐私（2026）',
  descEn: 'Audit up to 5,000 WhatsApp order and contact CSV rows privately in browser RAM—catch invalid E.164 phones, opted-out contacts, 2,000-char URLs, formulas, and card hints.',
  descZh: '在浏览器本地内存审核最多 5,000 行 WhatsApp 联系与订单表，一键筛出异常号码、退订客户、超长链接、公式风险与卡号邮箱残留。',
  htmlEn: `
<p>Every growing bakery, flower shop, or wholesale desk eventually moves beyond scrolling chat threads into exported spreadsheets holding thousands of contact rows and order links. One unverified spreadsheet upload can accidentally blast promotions to opted-out numbers, break half your table with scientific-notation phones, trigger malicious Excel formulas, or leak customer email addresses and payment-card strings inside shared team folders. Processing files strictly inside browser memory keeps every customer phone number safely on your computer.</p>
<p>This reference details the eight-column RFC 4180 CSV schema supported by ChatBench Tab 3, maps all seven automated hygiene flags, and outlines a calm Friday-morning handoff checklist for lean retail and agency teams.</p>

<h2>1. Standard Eight-Column WhatsApp Order CSV Schema</h2>
<p>ChatBench follows <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV syntax</a> accurately, parsing quoted commas, double-quote escapes, accented names, and multi-line notes cleanly without altering Unicode text:</p>
<table>
<thead><tr><th>Column Name</th><th>Format</th><th>Sample Value</th><th>Audit Role</th></tr></thead>
<tbody>
<tr><td><code>row_id</code></td><td>Unique ID</td><td><code>WA-101</code></td><td>Flags duplicate export records</td></tr>
<tr><td><code>sku_or_label</code></td><td>Text</td><td><code>Sourdough Weekend Box</code></td><td>Catches empty product labels</td></tr>
<tr><td><code>e164_phone</code></td><td>Digits / +</td><td><code>+14155550194</code></td><td>Checks 7–15 digit E.164 syntax</td></tr>
<tr><td><code>prefill_text</code></td><td>Plain text</td><td><code>Order 2 boxes Saturday</code></td><td>Tests encoded URL ≤ 2,000 &amp; PII</td></tr>
<tr><td><code>consent_status</code></td><td>Status</td><td><code>opted_in</code></td><td>Blocks unconsented messaging</td></tr>
<tr><td><code>order_value</code></td><td>Number</td><td><code>46</code></td><td>Tracks estimated order dollars</td></tr>
<tr><td><code>hours_window</code></td><td>Integer</td><td><code>24</code></td><td>Documents expected reply window</td></tr>
<tr><td><code>note</code></td><td>Text</td><td><code>Saturday pickup slot</code></td><td>Screens emails, PANs &amp; formulas</td></tr>
</tbody>
</table>

<h2>2. Seven Automated Hygiene Flags &amp; Fixes</h2>
<p>Each local scan checks records against practical <a href="https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts" target="_blank" rel="noopener">FCC opt-in messaging guidance</a>, <a href="https://www.itu.int/rec/T-REC-E.164" target="_blank" rel="noopener">ITU-T E.164 rules</a>, <a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP CSV injection guidance</a>, and <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS data-minimization basics</a>:</p>
<table>
<thead><tr><th>Flag Code</th><th>Trigger Condition</th><th>Business Risk</th><th>Recommended Action</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>Non-numeric cell starts with <code>= + - @ \t \r</code></td><td>Arbitrary execution inside Excel</td><td>Prefix single quote via Safe Export</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>Blank ID, label, phone, or consent</td><td>Broken imports &amp; missing orders</td><td>Fill or remove incomplete rows</td></tr>
<tr><td><code>INVALID_E164_PHONE</code></td><td>Digits fail <code>/^[1-9]\d{6,14}$/</code></td><td>Broken click-to-chat buttons</td><td>Strip trunk zero &amp; fix country code</td></tr>
<tr><td><code>DUPLICATE_ROW</code></td><td>Repeated <code>row_id</code> across rows</td><td>Double prep &amp; duplicate messages</td><td>Keep one clean canonical row</td></tr>
<tr><td><code>UNCONSENTED_BROADCAST</code></td><td>Consent ≠ opted_in / yes / true</td><td>Opt-out disputes &amp; bans</td><td>Remove before any campaign</td></tr>
<tr><td><code>URL_OVER_2000_CHARS</code></td><td>Encoded <code>wa.me</code> URL &gt; 2,000 chars</td><td>Truncated text on mobile WebViews</td><td>Shorten pre-filled wording</td></tr>
<tr><td><code>SENSITIVE_PII_OR_CARD</code></td><td>Email, 13–16 digit PAN, or “cvv”</td><td>Fraud &amp; severe privacy exposure</td><td>Delete sensitive values immediately</td></tr>
</tbody>
</table>

<h2>3. Why Zero-Upload Browser RAM Protects Contact Lists</h2>
<p>Customer phonebooks are sensitive business assets. Uploading raw contact exports to random free online cleaners risks leaking loyal buyers onto third-party servers. Built under <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR minimization standards</a>, <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA protections</a>, and the <a href="https://developer.mozilla.org/en-US/docs/Web/API/File" target="_blank" rel="noopener">MDN File API</a>, every check stays strictly inside your active tab:</p>
<table>
<thead><tr><th>Audit Method</th><th>Leaves Device?</th><th>Formula Defense</th><th>5,000-Row Speed</th></tr></thead>
<tbody>
<tr><td>Random online CSV formatter</td><td>Yes (leak risk)</td><td>Rarely included</td><td>Slow queue</td></tr>
<tr><td>Double-clicking raw file in Excel</td><td>No</td><td>May execute formulas</td><td>Corrupts E.164 phones</td></tr>
<tr><td><strong>ChatBench Pro (RAM)</strong></td><td><strong>Never uploaded</strong></td><td><strong>Single-quote + UTF-8 BOM</strong></td><td><strong>Milliseconds</strong></td></tr>
</tbody>
</table>

<h2>4. Safe Export Verification Checklist Before Re-Importing</h2>
<p>Cross-check cleaned exports using <a href="https://support.google.com/docs/answer/40608" target="_blank" rel="noopener">Google Sheets import tips</a> and <a href="https://faq.whatsapp.com/5913398998672934" target="_blank" rel="noopener">WhatsApp link guidelines</a> alongside <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener">FTC transparency rules</a>:</p>
<table>
<thead><tr><th>Export Item</th><th>Passing Target</th><th>Verified By</th></tr></thead>
<tbody>
<tr><td>Leading UTF-8 BOM (<code>\uFEFF</code>)</td><td>Included automatically</td><td>Safe Export button</td></tr>
<tr><td>Formula prefix count</td><td>0 active risks</td><td><code>FORMULA</code> KPI = 0</td></tr>
<tr><td>Card / CVV / email strings</td><td>0 rows flagged</td><td><code>SENSITIVE_PII_OR_CARD</code></td></tr>
<tr><td>E.164 phone syntax</td><td>100% valid digits</td><td><code>INVALID_E164_PHONE</code></td></tr>
</tbody>
</table>

<h2>5. Clean Team Handoff Workflow (Raw → Audited → Brief)</h2>
<p>Store teams and agencies protect customer privacy best by separating raw files from executive summaries:</p>
<table>
<thead><tr><th>Step</th><th>Owner</th><th>Artifact Shared</th><th>Privacy Rule</th></tr></thead>
<tbody>
<tr><td>1. Export local CSV</td><td>Store Admin</td><td>Private desktop copy</td><td>Never drop raw phones in chat</td></tr>
<tr><td>2. Run RAM audit</td><td>Ops Lead</td><td>WA01–WA10 + 7 flag checks</td><td>Zero upload, clear all flags</td></tr>
<tr><td>3. Archive clean CSV</td><td>Ops Lead</td><td>UTF-8 BOM safe file</td><td>0 formulas, 0 cards, 0 dupes</td></tr>
<tr><td>4. Share summary</td><td>Account Manager</td><td>90-day revocable brief</td><td>Aggregate counts &amp; profit only</td></tr>
</tbody>
</table>

<h2>6. Neutralizing Spreadsheet Formula Attacks Without Breaking Numbers</h2>
<p>Custom pickup notes submitted by untrusted visitors occasionally begin with <code>=CMD|</code> or <code>+HYPERLINK</code>. Opening those raw files in Excel executes dangerous commands automatically. ChatBench Safe Export prepends a single quote before non-numeric cells starting with <code>= + - @ \t \r</code> while leaving negative numbers like <code>-12.50</code> untouched.</p>

<h2>7. Splitting Huge Seasonal Lists Past 5,000 Rows</h2>
<p>Holiday catering weeks or big wholesale trade shows sometimes generate more than 5,000 inquiry rows. Split exports cleanly by week or storefront region into separate local CSV files so browser RAM stays instantaneous on ordinary laptops while every contact receives full consent and E.164 checking.</p>

<h2>8. Spotting Card-Digit Mistakes Before They Spread</h2>
<p>Even polite customers occasionally paste a card number inside a pickup note without being asked. Running Tab 3 weekly catches accidental 13–16 digit runs or “cvv” text instantly so your staff can delete the raw message and clean internal spreadsheets right away.</p>

<h2>9. Preserving Multilingual Names &amp; Accented Addresses</h2>
<p>Cross-border merchants collect Spanish accents, French notes, Arabic greetings, and Chinese SKU titles inside the same CSV. Always preview the first and last five rows after export to verify UTF-8 BOM encoding kept every character crisp and every column neatly aligned before importing into another tool.</p>

<h2>10. Weekly Five-Minute Pre-Weekend Prep Habit</h2>
<p>Every Friday morning, load that week’s confirmed bakery or florist orders into ChatBench Tab 3, fix any invalid phones or duplicate rows, and save one clean dated backup. Five quiet minutes keep weekend fulfillment calm, accurate, and completely free of unconsented message mistakes.</p>

<h2>11. Designing Clear Consent Logs for Local &amp; Cross-Border Shops</h2>
<p>Good list hygiene starts well before exporting a spreadsheet. Whenever a shopper fills out a wedding cake quote form, subscribes to seasonal harvest drops, or checks an opt-in box at pickup checkout, capture three plain facts alongside the phone number: exact timestamp, collection page or counter card source, and precise consent wording shown at that moment. Store those fields securely inside your primary order database and export strictly <code>opted_in</code> contacts into promotional review sheets. Keeping unsubscribed or ambiguous entries separated inside your master records prevents accidental outreach mistakes, simplifies responding if a buyer ever asks when they joined, and keeps your store phone number reputable over years of seasonal campaigns.</p>

<h2>12. Handling Large Agency Audits Across Multiple Client Brands</h2>
<p>Independent e-commerce agencies auditing five or ten bakery, dental-supply, or apparel wholesalers frequently inherit messy exports combining inconsistent headers, trailing whitespace, regional phone prefixes, and legacy customer notes exported from old CRM platforms. Process one client file at a time inside separate browser tabs so zero rows ever cross between brands. Normalize header titles into the exact eight columns (<code>row_id</code> through <code>note</code>), resolve every <code>FORMULA_RISK</code>, <code>DUPLICATE_ROW</code>, and <code>SENSITIVE_PII_OR_CARD</code> flag completely, save a clean dated UTF-8 BOM output directly to that client’s private folder, and share only high-level pass counts via a revocable 90-day brief—never raw phone lists in email threads or public chat rooms.</p>

<h2>13. Troubleshooting Delimiters, Semicolons &amp; Quoted Line Breaks</h2>
<p>European spreadsheet exports frequently save columns separated by semicolons rather than commas, or wrap multi-line delivery notes inside double quotes. When Tab 3 shows only a single merged column after pasting, re-export the file using standard comma-delimited UTF-8 CSV format inside Google Sheets or LibreOffice Calc. Keep literal quotes inside product titles doubled per RFC 4180 rules, verify that empty trailing rows at the bottom of the file are trimmed cleanly, and re-run the quick local audit before saving your final formula-safe UTF-8 BOM backup for team use.</p>

<p><strong>Operational note:</strong> Local CSV screening supports internal hygiene and basic consent reminders only. It does not certify TCPA, GDPR, PCI DSS, or Meta Business Policy compliance.</p>
`,
  htmlZh: `
<p>烘焙坊、花艺定制或批发团队做大之后，很快就会从翻手机聊天记录转到用表格管理成百上千条订单和联系号码。只要有一份未经检查的表格被误传出去，就可能把促销信息发给退订顾客、因为科学计数法弄坏一半号码、双击打开时触发恶意公式，甚至把顾客邮箱和银行卡号泄进协作群。把审核全程放进浏览器本地内存，才能稳稳护住客户名单。</p>
<p>下文列出 ChatBench 第 3 页签支持的标准八列 RFC 4180 表头、七类自动异常标记，以及适合小团队和代运营的周五五分钟交接做法。</p>

<h2>1. WhatsApp 接单审核专用八列标准表头</h2>
<p>严格兼容 <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV 标准</a>，正文中包含逗号、双引号、重音符号或换行符都能准确解析：</p>
<table>
<thead><tr><th>列名</th><th>格式</th><th>示例值</th><th>检查作用</th></tr></thead>
<tbody>
<tr><td><code>row_id</code></td><td>唯一编号</td><td><code>WA-101</code></td><td>揪出重复导出的订单记录</td></tr>
<tr><td><code>sku_or_label</code></td><td>文本</td><td><code>Sourdough Weekend Box</code></td><td>排查漏填商品名称</td></tr>
<tr><td><code>e164_phone</code></td><td>数字 / +</td><td><code>+14155550194</code></td><td>核验 7–15 位国际号码格式</td></tr>
<tr><td><code>prefill_text</code></td><td>纯文本</td><td><code>Order 2 boxes Saturday</code></td><td>检测编码后是否超 2,000 字符</td></tr>
<tr><td><code>consent_status</code></td><td>状态</td><td><code>opted_in</code></td><td>拦截未获同意的群发风险</td></tr>
<tr><td><code>order_value</code></td><td>数字</td><td><code>46</code></td><td>统计预估订单金额</td></tr>
<tr><td><code>hours_window</code></td><td>整数</td><td><code>24</code></td><td>记录承诺回复时长窗口</td></tr>
<tr><td><code>note</code></td><td>文本</td><td><code>Saturday pickup slot</code></td><td>筛查邮箱、卡号与公式前缀</td></tr>
</tbody>
</table>

<h2>2. 七类异常标记触发规则与处理办法</h2>
<p>参照 <a href="https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts" target="_blank" rel="noopener">FCC 消息同意指引</a>、<a href="https://www.itu.int/rec/T-REC-E.164" target="_blank" rel="noopener">ITU-T E.164 规范</a>、<a href="https://owasp.org/www-community/attacks/CSV_Injection" target="_blank" rel="noopener">OWASP 表格公式注入防护</a> 与 <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS 最小化原则</a>：</p>
<table>
<thead><tr><th>异常标记</th><th>触发条件</th><th>风险说明</th><th>建议改法</th></tr></thead>
<tbody>
<tr><td><code>FORMULA_RISK</code></td><td>非纯数字以 <code>= + - @ \t \r</code> 开头</td><td>Excel 打开自动运行公式</td><td>点击安全导出自动加单引号</td></tr>
<tr><td><code>MISSING_FIELD</code></td><td>编号、商品、号码或同意为空</td><td>导入报错或漏单</td><td>补齐或移除残缺行</td></tr>
<tr><td><code>INVALID_E164_PHONE</code></td><td>不满足 7–15 位非零开头数字</td><td>按钮点击跳转失效</td><td>去掉前导零并补对国家码</td></tr>
<tr><td><code>DUPLICATE_ROW</code></td><td><code>row_id</code> 重复出现</td><td>重复备货或重复联系</td><td>合并去重仅留一条</td></tr>
<tr><td><code>UNCONSENTED_BROADCAST</code></td><td>同意状态非 opted_in / yes / true</td><td>退订投诉与封号风险</td><td>发送前立刻剔除</td></tr>
<tr><td><code>URL_OVER_2000_CHARS</code></td><td>编码后 <code>wa.me</code> 超 2,000 字符</td><td>手机内嵌浏览器截断</td><td>精简预填文案或改用短代号</td></tr>
<tr><td><code>SENSITIVE_PII_OR_CARD</code></td><td>混入邮箱、13–16 位卡号或 cvv</td><td>欺诈与严重隐私泄露</td><td>立刻删除敏感字符并核查原话</td></tr>
</tbody>
</table>

<h2>3. 为什么纯浏览器内存审核最护隐私</h2>
<p>客户电话名单属于核心资产，绝不能随意传进不明免费在线格式转换站。遵循 <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR 最小化原则</a>、<a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA 隐私要求</a> 与 <a href="https://developer.mozilla.org/en-US/docs/Web/API/File" target="_blank" rel="noopener">MDN 本地文件规范</a>，文件全程不离开您的电脑：</p>
<table>
<thead><tr><th>处理方式</th><th>文件是否离开本机</th><th>公式注入防护</th><th>5,000 行速度</th></tr></thead>
<tbody>
<tr><td>免费在线转换网站</td><td>会上传（泄露风险）</td><td>几乎不支持</td><td>排队较慢</td></tr>
<tr><td>Excel 直接双击原文件</td><td>不会上传</td><td>可能执行恶意公式</td><td>易损坏长号码</td></tr>
<tr><td><strong>ChatBench Pro（内存）</strong></td><td><strong>绝不上传</strong></td><td><strong>单引号转义 + UTF-8 BOM</strong></td><td><strong>毫秒级完成</strong></td></tr>
</tbody>
</table>

<h2>4. 导入其他工具前的四项快速核对</h2>
<p>结合 <a href="https://support.google.com/docs/answer/40608" target="_blank" rel="noopener">Google Sheets CSV 导入说明</a>、<a href="https://faq.whatsapp.com/5913398998672934" target="_blank" rel="noopener">WhatsApp 链接规范</a> 与 <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener">FTC 清晰告知指引</a>：</p>
<table>
<thead><tr><th>核对项目</th><th>合格标准</th><th>确认位置</th></tr></thead>
<tbody>
<tr><td>开头 UTF-8 BOM（<code>\uFEFF</code>）</td><td>已自动写入</td><td>安全导出内置</td></tr>
<tr><td>公式风险总数</td><td>0 处异常</td><td><code>FORMULA</code> 统计为 0</td></tr>
<tr><td>邮箱 / 卡号 / cvv</td><td>0 行命中</td><td><code>SENSITIVE_PII_OR_CARD</code></td></tr>
<tr><td>E.164 国际号码</td><td>全部有效</td><td><code>INVALID_E164_PHONE</code> 为 0</td></tr>
</tbody>
</table>

<h2>5. 清晰安全的团队交接四步法</h2>
<p>将包含真实电话号码的原始文件与对外汇报的脱敏简报彻底分开：</p>
<table>
<thead><tr><th>步骤</th><th>负责角色</th><th>对应产物</th><th>隐私要求</th></tr></thead>
<tbody>
<tr><td>1. 导出原始 CSV</td><td>店铺管理员</td><td>仅存本机私密目录</td><td>严禁把原号码发群聊</td></tr>
<tr><td>2. 浏览器本地体检</td><td>运营主管</td><td>WA01–WA10 与七项标记</td><td>绝不上传，清干净异常</td></tr>
<tr><td>3. 归档安全版本</td><td>运营主管</td><td>UTF-8 BOM 安全表格</td><td>0 公式、0 卡号、0 重复</td></tr>
<tr><td>4. 分享脱敏简报</td><td>项目顾问</td><td>90 天可撤回只读链接</td><td>只展示汇总利润与单数</td></tr>
</tbody>
</table>

<h2>6. 化解表格公式风险且不破坏正常负数</h2>
<p>如果顾客备注里混进了 <code>=CMD|</code> 或危险超链接字符，同事双击打开原表就可能触发风险。安全导出会自动给危险开头的非纯数字文本补上前导单引号，同时原样保留像 <code>-12.50</code> 这样的正常数字。</p>

<h2>7. 旺季咨询突破 5,000 行时按周拆分体检</h2>
<p>逢年过节礼盒或展会询盘突破 5,000 行时，只要按周或按国家拆成多份本地 CSV 分别体检，普通笔记本电脑也能毫秒级顺畅跑完。</p>

<h2>8. 提前扫出顾客不小心发来的银行卡号</h2>
<p>偶尔有热心买家会在备注里主动填进一段卡号。每周跑一次本地审核，可以立刻定位 13–16 位疑似卡号或 cvv 提示，提醒店员及时清理原记录并改发官方付款链接。</p>

<h2>9. 照顾多国语言与重音符号不乱码</h2>
<p>跨境店铺经常同时收到西语重音、法语地址和中文商品名。导出安全文件后抽查头尾五条记录，确认 UTF-8 BOM 完整保留文字且没有错列。</p>

<h2>10. 每周五早上五分钟稳稳做好周末备货审核</h2>
<p>每周五把已确认订单拖进 ChatBench 第 3 页签快速过一遍，清干净异常号码和重复行再备货，周末出餐与配送自然井井有条。</p>

<h2>11. 留好清晰可查的订阅同意记录</h2>
<p>想让联系名单长期健康不踩坑，关键功夫在收集阶段。无论顾客是在定制蛋糕询价页、节日上新订阅框，还是柜台二维码表单勾选同意接收消息，建议在自家系统里顺手留存三项基础记录：勾选日期时间、来源页面或门店编号，以及当时展示的同意文案。需要准备节日上新清单时，只导出状态明确为 <code>opted_in</code> 的记录放进审核表；对于已退订或来源不明的旧号码单独隔离保存。这样做既能避免误发引起反感，也能在顾客询问来源时立刻给出清楚答复，稳妥保护商家号码信誉。</p>

<h2>12. 代运营同时管理多个客户名单时的防混用习惯</h2>
<p>不少电商顾问同时服务五到十家本地烘焙、花艺或批发客户，拿到的原始表格常常表头五花八门、夹杂多余空格和各种本地电话写法。处理时最好一次只打开一位客户的表格，避免数据混淆；先把列名整理成标准的八列格式，逐项清掉公式风险、重复编号和误填的邮箱卡号，导出一份带 UTF-8 BOM 的干净文件只存进该客户专属加密目录；最后发给老板确认进展时，只需分享 90 天可撤回的汇总简报，绝不把包含真实电话号码的原文件直接扔进聊天群或普通邮件。</p>

<p><strong>使用边界说明：</strong>本地表格审核仅作运营卫生与订阅提醒参考，不构成 TCPA、GDPR、PCI DSS 或 Meta 政策官方合规认证。</p>
`,
  faqsEn: [
    ['How many WhatsApp CSV rows can ChatBench Pro audit locally?', 'Free previews 20 rows; Pro ($19 one-time) audits and exports up to 5,000 rows inside browser RAM.'],
    ['Are phone numbers ever uploaded to a remote server?', 'No. All parsing, E.164 checks, and safe CSV exports stay strictly inside your browser tab.'],
    ['What does SENSITIVE_PII_OR_CARD flag?', 'Emails, 13–16 digit card-length strings, or the term "cvv" inside prefill_text or note fields.'],
    ['Why verify URL_OVER_2000_CHARS on pre-filled messages?', 'Non-ASCII text expands sharply when percent-encoded; URLs above 2,000 characters truncate on older WebViews and QR scanners.'],
    ['How does safe export guard Excel users?', 'It prepends a single quote before non-numeric cells starting with =, +, -, @, tab, or CR, plus a UTF-8 BOM.'],
    ['Does passing CSV hygiene certify Meta or GDPR compliance?', 'No. It supports internal hygiene only; confirm formal rules with qualified counsel.'],
  ],
  faqsZh: [
    ['ChatBench Pro 一次最多能审核多少行表格？', '免费版预览 20 行；升级 Pro（$19 一次买断）可在浏览器内存审核并导出最多 5,000 行。'],
    ['客户电话号码会被上传到云端服务器吗？', '绝不会。读取、号码核验与安全导出全程在本地浏览器标签页里完成。'],
    ['SENSITIVE_PII_OR_CARD 会标出哪些风险？', '自动识别预填消息或备注里的邮箱、13–16 位疑似卡号数字以及 cvv 字样。'],
    ['为什么要检查超过 2,000 字符的链接？', '中文和表情编码后会大幅膨胀，超过 2,000 字符在老款浏览器或扫码器里很容易被截断。'],
    ['安全导出怎么防住 Excel 公式攻击？', '给危险开头的非纯数字文本补上前导单引号，同时写入 UTF-8 BOM 防止乱码。'],
    ['审核全部通过就等于拿到 Meta 或 GDPR 认证了吗？', '不是。本工具仅作内部卫生与提醒参考，正式合规仍需咨询专业人士。'],
  ],
};
