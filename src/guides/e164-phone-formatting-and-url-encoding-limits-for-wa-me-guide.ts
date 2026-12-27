export default {
  slug: 'e164-phone-formatting-and-url-encoding-limits-for-wa-me-guide',
  titleEn: 'E.164 Phone Formatting & URL Encoding Limits for wa.me Links (2026)',
  titleZh: 'wa.me 链接的 E.164 国际号码格式与网址编码长度指南（2026）',
  descEn: 'Eliminate broken WhatsApp Click-to-Chat buttons caused by leading zeroes, plus signs, spaces, punctuation, emoji percent-encoding inflation, and the 2,000-char URL cap.',
  descZh: '彻底解决一键聊天按钮打不开的常见问题：前导零、加号空格括号、中文与表情编码膨胀，以及 2,000 字符网址长度上限。',
  htmlEn: `
<p>Nothing frustrates a mobile buyer faster than tapping a polished “Order on WhatsApp” button only to hit a blank screen or an invalid-phone error. Nine times out of ten, the failure traces back to one tiny syntax mistake: leaving a leading zero after a country code, keeping dashes or parentheses inside the <code>wa.me</code> path, or packing a multi-language order summary that silently balloons past 2,000 characters once percent-encoded. Cross-checking <a href="https://faq.whatsapp.com/5913398998672934" target="_blank" rel="noopener">WhatsApp Click-to-Chat docs</a> and <a href="https://www.itu.int/rec/T-REC-E.164" target="_blank" rel="noopener">ITU-T E.164 numbering specifications</a> prevents nearly every broken link.</p>
<p>This technical reference explains clean E.164 digit normalization across major markets, reveals how percent-encoding multiplies non-ASCII text weight, and lists exact pre-launch checks for desktop and mobile browsers.</p>

<h2>1. Clean E.164 Phone Formatting Examples Across 6 Regions</h2>
<p>Inside <code>https://wa.me/&lt;digits&gt;</code>, you must drop the leading <code>+</code> sign, spaces, hyphens, parentheses, and national trunk prefix zeroes—leaving strictly 7 to 15 international digits:</p>
<table>
<thead><tr><th>Country / Region</th><th>Local Display Style</th><th>Broken wa.me Input</th><th>Valid wa.me Path</th></tr></thead>
<tbody>
<tr><td>United States</td><td>(415) 555-0194</td><td><code>+1 (415) 555-0194</code></td><td><code>14155550194</code></td></tr>
<tr><td>United Kingdom</td><td>020 7946 0182</td><td><code>4402079460182</code> (extra 0)</td><td><code>442079460182</code></td></tr>
<tr><td>Singapore</td><td>6123 4567</td><td><code>+65-6123-4567</code></td><td><code>6561234567</code></td></tr>
<tr><td>Germany</td><td>030 901820</td><td><code>0049030901820</code></td><td><code>4930901820</code></td></tr>
<tr><td>Brazil</td><td>(11) 98765-4321</td><td><code>+55 (11) 98765-4321</code></td><td><code>5511987654321</code></td></tr>
<tr><td>Australia</td><td>0412 345 678</td><td><code>610412345678</code> (extra 0)</td><td><code>61412345678</code></td></tr>
</tbody>
</table>

<h2>2. Why Percent-Encoding Multiplies Non-ASCII Message Lengths</h2>
<p>Following <a href="https://datatracker.ietf.org/doc/html/rfc3986" target="_blank" rel="noopener">RFC 3986 URI encoding rules</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent" target="_blank" rel="noopener">MDN encodeURIComponent documentation</a>, ordinary English letters stay 1 character wide while spaces, punctuation, Chinese characters, and emojis expand sharply:</p>
<table>
<thead><tr><th>Character Example</th><th>Visible Length</th><th>Encoded Form</th><th>Encoded Bytes / Chars</th></tr></thead>
<tbody>
<tr><td><code>A</code> (ASCII letter)</td><td>1</td><td><code>A</code></td><td>1 char (1×)</td></tr>
<tr><td>Space character</td><td>1</td><td><code>%20</code></td><td>3 chars (3×)</td></tr>
<tr><td><code>&amp;</code> or <code>+</code></td><td>1</td><td><code>%26</code> / <code>%2B</code></td><td>3 chars (3×)</td></tr>
<tr><td><code>蛋糕</code> (Chinese)</td><td>2</td><td><code>%E8%9B%8B%E7%B3%95</code></td><td>18 chars (9×)</td></tr>
<tr><td><code>🎂</code> (Emoji)</td><td>1 symbol</td><td><code>%F0%9F%8E%82</code></td><td>12 chars (12×)</td></tr>
</tbody>
</table>
<p>That 9× to 12× multiplier explains why a friendly 200-character Chinese or emoji-heavy menu template suddenly exceeds 2,000 URL characters—causing older Android WebViews, QR code scanners, or email link wrappers to truncate the ending cleanly off your order.</p>

<h2>3. Comparing URL Length Caps Across Browsers, Scanners &amp; Apps</h2>
<p>Staying safely beneath 2,000 encoded characters protects every buyer touchpoint (<a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">mobile web reliability</a> and <a href="https://www.w3.org/TR/html52/" target="_blank" rel="noopener">HTML link interoperability</a>):</p>
<table>
<thead><tr><th>Channel / Client</th><th>Safe Practical URL Limit</th><th>Risk When Exceeded</th></tr></thead>
<tbody>
<tr><td>Printed QR code sticker</td><td>300 – 500 chars ideal</td><td>Dense dots fail phone camera focus</td></tr>
<tr><td>Instagram / social bio</td><td>500 – 1,000 chars</td><td>Link shorteners or truncation errors</td></tr>
<tr><td>Desktop &amp; mobile browsers</td><td>≤ 2,000 chars (WA02 cap)</td><td>Old WebViews &amp; proxies reject GET</td></tr>
<tr><td>Corporate email firewalls</td><td>≤ 1,500 – 2,000 chars</td><td>Wrapped tracking URLs break text</td></tr>
</tbody>
</table>

<h2>4. Five Common Encoding Bugs That Break Order Parameters</h2>
<p>Never concatenate raw strings manually without calling proper URL encoding—unencoded <code>&amp;</code> or <code>#</code> characters chop off half your order note silently. Check <a href="https://owasp.org/www-community/attacks/xss/" target="_blank" rel="noopener">OWASP encoding safety</a> alongside <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 CSV handling</a>:</p>
<table>
<thead><tr><th>Broken Character</th><th>What Goes Wrong</th><th>Correct Encoded Result</th></tr></thead>
<tbody>
<tr><td>Raw <code>&amp;</code> in “Rose &amp; Lily”</td><td>Cuts message right at “&amp;”</td><td><code>Rose%20%26%20Lily</code></td></tr>
<tr><td>Raw <code>#</code> in “Apt #4B”</td><td>Turns rest into URL fragment</td><td><code>Apt%20%234B</code></td></tr>
<tr><td>Raw <code>+</code> in phone or note</td><td>Often decoded as a blank space</td><td>Digits only in path; <code>%2B</code> in text</td></tr>
<tr><td>Double-encoded <code>%2520</code></td><td>Customer sees literal “%20” words</td><td>Encode raw plain text exactly once</td></tr>
<tr><td>Leading <code>00</code> dial prefix</td><td>Fails international routing</td><td>Strip <code>00</code>; keep country code</td></tr>
</tbody>
</table>

<h2>5. Pre-Launch Testing Checklist Across Four Devices</h2>
<p>Before printing 1,000 flyer QR stickers or pushing a new checkout button live, validate each URL carefully against <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">lean QA practice</a>, <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR safety</a>, and <a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener">NIST hygiene habits</a>:</p>
<table>
<thead><tr><th>Check Step</th><th>Target Result</th><th>Verified By</th></tr></thead>
<tbody>
<tr><td>Phone digits count</td><td>7 to 15 digits, no leading 0</td><td>WA01 green check</td></tr>
<tr><td>Encoded URL length</td><td>≤ 2,000 characters</td><td>WA02 green check</td></tr>
<tr><td>Desktop WhatsApp Web</td><td>Pre-fill displays exact wording</td><td>Manual test tap</td></tr>
<tr><td>iOS &amp; Android camera QR</td><td>Opens directly without %20 noise</td><td>Two physical phones</td></tr>
</tbody>
</table>

<h2>6. Why Short Clean Product Codes Save QR Density</h2>
<p>If your café puts a WhatsApp order QR sticker on every table or cake box, keep pre-filled wording brisk: replace paragraph-long descriptions with a concise SKU label like <code>BOX-WKND</code> and quantity. Shorter URLs create larger, chunkier QR squares that phone cameras scan instantaneously even inside dimly lit bakeries or evening markets.</p>

<h2>7. Handling Excel Stripping Plus Signs &amp; Scientific Notation</h2>
<p>Importing international phone numbers directly into Microsoft Excel frequently transforms <code>14155550194</code> into <code>1.41556E+10</code>—destroying the last four digits forever if saved over! Always format phone columns as explicit Text prior to editing, and verify every row inside ChatBench Tab 3 so <code>INVALID_E164_PHONE</code> catches corrupted scientific strings instantly before publishing.</p>

<h2>8. Single-Encode Discipline Across Multi-System Handoffs</h2>
<p>One sneaky bug happens when a copywriter builds a valid encoded link in ChatBench, then pastes that already-encoded string inside a WordPress plugin that runs <code>encodeURIComponent()</code> a second time. Shoppers suddenly receive ugly <code>Hi%20Bakery%2C</code> text inside chat. Always store raw readable text inside your CSV <code>prefill_text</code> column and run encoding exactly once at final link render time.</p>

<h2>9. Protecting International Country-Code Updates</h2>
<p>Global teams rotating regional sales lines (US, UK, Singapore, Germany) should test every new regional number inside ChatBench Tab 1 before printing packaging or launching paid ads—keeping zero stray trunk zeroes, valid 7–15 digits, and clean JSON backups synced across every storefront landing page.</p>

<h2>10. Double-Checking Deep Links After Theme or CMS Upgrades</h2>
<p>Website theme migrations occasionally strip special characters or alter query parameters silently when sanitizing custom button URLs. After every major Shopify, WooCommerce, or Wix layout update, tap one live mobile order button on both iOS and Android to confirm the pre-filled SKU, quantity, and pickup note still arrive cleanly without stray encoding artifacts or missing numbers.</p>

<h2>11. Troubleshooting Multi-Line Newlines, Emoji &amp; Non-Latin Scripts</h2>
<p>Many store owners paste attractive multi-line greetings containing line breaks, bullet symbols, currency signs, or bilingual product titles. Inside standard URL encoding, a single Unix newline becomes <code>%0A</code> (three characters), a Windows CRLF newline doubles to <code>%0D%0A</code> (six characters), a euro sign <code>€</code> becomes <code>%E2%82%AC</code> (nine characters), and festive heart or cake emojis expand to twelve encoded characters apiece. Keep mobile templates concise on a single readable sentence using plain hyphens or commas as separators. That choice guarantees crisp preview bubbles inside WhatsApp Web, iOS Safari, Chrome on Android, and desktop Slack previews without crossing browser URL limits or crashing legacy barcode readers.</p>

<h2>12. Field Diagnostic Guide When Customers Report Broken Buttons</h2>
<p>When a shopper messages you by email saying your WhatsApp button did not open, work through four quick checks in sixty seconds. First, inspect the digits immediately after <code>https://wa.me/</code> and verify zero spaces, zero <code>+</code> signs, zero parentheses, and no extra domestic trunk zero after country codes like 44, 49, or 61. Second, check whether the string contains <code>%2520</code>, which proves a CMS plugin double-encoded your already-encoded query parameter. Third, verify total character length stays well under 2,000 characters on mobile WebViews and under 500 characters on printed QR codes. Fourth, confirm the business phone itself actually runs an active WhatsApp or WhatsApp Business account on a real SIM line—something offline syntax tools intentionally leave to manual two-phone verification before campaign launch. Finally, record every tested storefront link inside a shared JSON backup file so seasonal staff never copy an old typo from an archived email signature or obsolete brochure draft.</p>

<p><strong>Operational note:</strong> Link syntax checks follow public URI and E.164 formatting conventions only. ChatBench is not affiliated with Meta or WhatsApp and sends zero live test messages.</p>
`,
  htmlZh: `
<p>手机买家点下漂亮的“WhatsApp 立即预订”按钮，结果跳出空白页或提示号码无效，这种体验最伤转化。十次里头有九次只是犯了一个极小却致命的格式错误：国家代码后面多留了一个前导零、链接里混进了加号空格或横杠，或者中文与表情符号经过网址编码后悄悄突破了 2,000 字符上限。对照 <a href="https://faq.whatsapp.com/5913398998672934" target="_blank" rel="noopener">WhatsApp 官方一键聊天说明</a> 与 <a href="https://www.itu.int/rec/T-REC-E.164" target="_blank" rel="noopener">ITU-T E.164 国际号码规范</a> 核对一遍，就能提前避开绝大多数死链。</p>
<p>下文用表格列清六个常见地区的正确号码写法、拆解中文与表情编码后到底膨胀多少倍，并给出上线前的四步多设备自检表。</p>

<h2>1. 六个常见国家 / 地区的正确 E.164 号码格式</h2>
<p>在 <code>https://wa.me/&lt;纯数字&gt;</code> 路径里，必须去掉开头的 <code>+</code> 号、空格、圆括号、短横线以及本地长途前缀零，只保留 7 到 15 位纯数字：</p>
<table>
<thead><tr><th>国家 / 地区</th><th>当地常见写法</th><th>错误 wa.me 写法</th><th>正确 wa.me 数字</th></tr></thead>
<tbody>
<tr><td>美国</td><td>(415) 555-0194</td><td><code>+1 (415) 555-0194</code></td><td><code>14155550194</code></td></tr>
<tr><td>英国</td><td>020 7946 0182</td><td><code>4402079460182</code>（多 0）</td><td><code>442079460182</code></td></tr>
<tr><td>新加坡</td><td>6123 4567</td><td><code>+65-6123-4567</code></td><td><code>6561234567</code></td></tr>
<tr><td>德国</td><td>030 901820</td><td><code>0049030901820</code></td><td><code>4930901820</code></td></tr>
<tr><td>巴西</td><td>(11) 98765-4321</td><td><code>+55 (11) 98765-4321</code></td><td><code>5511987654321</code></td></tr>
<tr><td>澳大利亚</td><td>0412 345 678</td><td><code>610412345678</code>（多 0）</td><td><code>61412345678</code></td></tr>
</tbody>
</table>

<h2>2. 为什么中文和表情编码后长度会暴涨 9–12 倍</h2>
<p>遵循 <a href="https://datatracker.ietf.org/doc/html/rfc3986" target="_blank" rel="noopener">RFC 3986 网址编码标准</a> 与 <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent" target="_blank" rel="noopener">MDN 编码说明</a>，英文字母编码后只占 1 位，但中文、空格和表情会成倍放大：</p>
<table>
<thead><tr><th>字符示例</th><th>肉眼字数</th><th>编码后形式</th><th>实际占网址长度</th></tr></thead>
<tbody>
<tr><td><code>A</code>（英文）</td><td>1</td><td><code>A</code></td><td>1 字符（1×）</td></tr>
<tr><td>普通空格</td><td>1</td><td><code>%20</code></td><td>3 字符（3×）</td></tr>
<tr><td><code>&amp;</code> 或 <code>+</code></td><td>1</td><td><code>%26</code> / <code>%2B</code></td><td>3 字符（3×）</td></tr>
<tr><td><code>蛋糕</code>（中文）</td><td>2</td><td><code>%E8%9B%8B%E7%B3%95</code></td><td>18 字符（9×）</td></tr>
<tr><td><code>🎂</code>（表情）</td><td>1 个符号</td><td><code>%F0%9F%8E%82</code></td><td>12 字符（12×）</td></tr>
</tbody>
</table>
<p>这就是为什么一段肉眼看似只有两百字的中文加表情菜单，编码后直接突破 2,000 字符上限，导致部分老款手机浏览器、扫码器或邮件安全网关直接截断后半段内容。</p>

<h2>3. 不同浏览端、扫码器与邮件客户端的安全上限</h2>
<p>将编码后总长度稳稳压在 2,000 字符以内，才能顾及所有打开环境（参考 <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">移动可靠性建议</a> 与 <a href="https://www.w3.org/TR/html52/" target="_blank" rel="noopener">HTML 链接规范</a>）：</p>
<table>
<thead><tr><th>分发入口</th><th>推荐安全长度</th><th>超长后常见故障</th></tr></thead>
<tbody>
<tr><td>印刷桌贴 / 包装二维码</td><td>300 – 500 字符以内</td><td>二维码点太密，暗光扫不出</td></tr>
<tr><td>社媒主页简介链接</td><td>500 – 1,000 字符</td><td>短链跳转出错或被截断</td></tr>
<tr><td>常见手机 / 桌面浏览器</td><td>≤ 2,000 字符（WA02 上限）</td><td>老旧内嵌浏览器报错拒开</td></tr>
<tr><td>企业邮件网关包裹后</td><td>≤ 1,500 – 2,000 字符</td><td>二次跳转参数丢失</td></tr>
</tbody>
</table>

<h2>4. 五个最容易把下单参数截断的编码坑</h2>
<p>千万别手动拼接文本内容而漏掉编码函数——只要文案里出现一个裸写的 <code>&amp;</code> 或 <code>#</code>，后面的数量和备注就会直接消失。对照 <a href="https://owasp.org/www-community/attacks/xss/" target="_blank" rel="noopener">OWASP 编码安全常识</a> 与 <a href="https://datatracker.ietf.org/doc/html/rfc4180" target="_blank" rel="noopener">RFC 4180 表格规范</a>：</p>
<table>
<thead><tr><th>危险符号 / 写法</th><th>出错后果</th><th>正确处理方式</th></tr></thead>
<tbody>
<tr><td>裸写 <code>&amp;</code>（如 Rose &amp; Lily）</td><td>消息在 &amp; 处被硬生生切断</td><td>编码为 <code>%26</code></td></tr>
<tr><td>裸写 <code>#</code>（如 Apt #4B）</td><td>后面内容变成页内锚标丢失</td><td>编码为 <code>%23</code></td></tr>
<tr><td>裸写 <code>+</code> 号</td><td>常常被解析成空白空格</td><td>号码区只留纯数字，正文用 <code>%2B</code></td></tr>
<tr><td>重复编码出 <code>%2520</code></td><td>顾客看到满屏乱码百分号</td><td>只对纯文本编码一次</td></tr>
<tr><td>保留 <code>00</code> 国际拨号前缀</td><td>识别失败无法进入对话</td><td>删去 <code>00</code> 直接从国家码开始</td></tr>
</tbody>
</table>

<h2>5. 印刷海报与正式上线前的四步核对</h2>
<p>参照 <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">精简自检做法</a>、<a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR 原则</a> 与 <a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener">NIST 卫生习惯</a>：</p>
<table>
<thead><tr><th>检查步骤</th><th>合格目标</th><th>核验位置</th></tr></thead>
<tbody>
<tr><td>国际号码位数</td><td>7–15 位纯数字，无前导零</td><td>WA01 绿标通过</td></tr>
<tr><td>编码后链接长度</td><td>≤ 2,000 字符</td><td>WA02 绿标通过</td></tr>
<tr><td>电脑网页版测试</td><td>预填文字完整清晰</td><td>手动点开核对</td></tr>
<tr><td>苹果 / 安卓相机扫码</td><td>无 %20 杂字符、直达对话</td><td>双机实测一遍</td></tr>
</tbody>
</table>

<h2>6. 桌贴二维码尽量使用简短商品代号</h2>
<p>如果门店要把一键下单二维码印在包装盒或宣传单上，建议别把整段菜单说明塞满链接，改成精简代号（如 <code>BOX-WKND</code>）配数量，二维码方格更疏朗，光线偏暗的咖啡厅也能秒扫。</p>

<h2>7. 警惕 Excel 把长手机号变成科学计数法</h2>
<p>直接双击打开 CSV 编辑国际号码时，Excel 经常会把 <code>14155550194</code> 变成 <code>1.41556E+10</code>，一旦覆盖保存，后几位数字就永久丢失了。编辑前先把号码列设为纯文本，并在 ChatBench 第 3 页签跑一遍，让 <code>INVALID_E164_PHONE</code> 提前拦下所有被改坏的号码。</p>

<h2>8. 坚持“只编码一次”的交接纪律</h2>
<p>常见返工来自两次重复编码：运营先拿到了编码后的完整链接，又贴进会自动编码的建站插件里，结果顾客打开一看满屏都是 <code>Hi%20</code>。表格的 <code>prefill_text</code> 列里永远只保存人类能读懂的原文字，只在最后生成按钮链接时统一编码一次。</p>

<h2>9. 多国家分站轮换号码时先做统一检验</h2>
<p>跨境店铺若分别运营美、英、新、德多条客服热线，每次更换新号码前先放进 ChatBench 第 1 页签测一遍格式并同步更新 JSON 备份，确保各地区页面按钮准确无误。</p>

<h2>10. 每次网站换主题或改版后实测一遍手机端按钮</h2>
<p>部分建站主题在升级清理自定义按钮链接时，会悄悄过滤掉特殊符号或截断查询参数。每次大改版后，拿苹果和安卓手机各点一次真实商品页按钮，确认商品、数量与备注依然完整无缺。</p>

<h2>11. 多行换行、货币符号与双语文案怎么省长度</h2>
<p>很多商家喜欢在预填文案里加好几行空行、项目符号、欧元符号或者节日表情。但在网址编码规则下，一个普通换行会变成 <code>%0A</code>（占 3 个字符），Windows 换行会变成 <code>%0D%0A</code>（占 6 个字符），欧元符号 <code>€</code> 变成 <code>%E2%82%AC</code>（占 9 个字符），一个常见表情直接占掉 12 个字符。建议优先用简洁的一行话配合普通逗号或短横线分隔信息，既在苹果、安卓和电脑网页端显示清晰，又能把二维码点阵压得更疏朗易扫，远胜堆砌装饰符号。</p>

<h2>12. 顾客反馈“按钮点不开”时的六十秒排查顺序</h2>
<p>遇到顾客发邮件说网站上的下单按钮打不开，只需按四步快速检查即可定位原因。第一步，看 <code>https://wa.me/</code> 后面的号码里有没有残留空格、加号、括号或英国/德国/澳大利亚国家码后面的多余前导零。第二步，搜索链接里是否出现了 <code>%2520</code>，一旦出现就说明建站工具对已经编码过的网址又重复编码了一次。第三步，核对总长度有没有超过 2,000 字符（印刷二维码最好小于 500 字符）。第四步，拿自己的手机亲自点开核实该客服号码确实已在 WhatsApp 上启用，因为离线格式校验不会替商家联网测试真实注册状态。</p>

<p><strong>使用边界说明：</strong>本工具仅依照公开网址与 E.164 规范做格式校验，与 Meta 或 WhatsApp 无隶属关系，也不发送真实测试消息。</p>
`,
  faqsEn: [
    ['Should I include the + sign inside a https://wa.me/ URL?', 'No. Strip +, spaces, dashes, and parentheses—use strictly 7 to 15 international digits after https://wa.me/.'],
    ['Why do UK or Australian numbers break on wa.me?', 'People often keep the domestic trunk leading 0 after country codes 44 or 61. Drop that extra zero.'],
    ['Why does Chinese text inflate wa.me URL length so fast?', 'Each UTF-8 byte becomes a 3-character %XX sequence, so non-ASCII scripts expand roughly 9× to 12×.'],
    ['What is the safe encoded URL length cap?', 'Keep encoded wa.me URLs at or below 2,000 characters (300–500 ideal for printed QR codes).'],
    ['Why did Excel ruin my phone column?', 'Excel auto-converts long digit strings to scientific notation unless the column is formatted as plain Text first.'],
    ['Does ChatBench test live phone numbers on Meta servers?', 'No. Validation checks E.164 digit syntax strictly offline in your browser tab.'],
  ],
  faqsZh: [
    ['https://wa.me/ 链接里要写加号 + 吗？', '不需要。必须去掉 + 号、空格、括号和短横线，只放 7 到 15 位纯数字。'],
    ['为什么英国或澳大利亚号码经常跳转失败？', '常见原因是国家码 44 或 61 后面多留了本地前缀零，去掉那个零即可正常使用。'],
    ['为什么中文预填消息会让链接长度暴涨？', '因为每个 UTF-8 字节编码后都会变成 3 位 %XX 字符，中文和表情会膨胀 9 到 12 倍。'],
    ['编码后的 wa.me 链接最好控制在多长以内？', '浏览器通用安全上限建议不超过 2,000 字符；用于印刷二维码建议尽量压在 300–500 字符以内。'],
    ['Excel 打开号码列为什么变成了带 E+10 的数字？', '表格软件默认把长数字当数值做科学计数处理，编辑前务必先把该列设成文本格式。'],
    ['ChatBench 会联网探测号码有没有注册 WhatsApp 吗？', '不会。本工具仅在浏览器本地检查 E.164 数字格式是否正确，不连接外部接口。'],
  ],
};
