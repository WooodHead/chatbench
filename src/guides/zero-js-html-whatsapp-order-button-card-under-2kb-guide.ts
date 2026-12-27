export default {
  slug: 'zero-js-html-whatsapp-order-button-card-under-2kb-guide',
  titleEn: 'Zero-JS HTML WhatsApp Order Button Card Under 2 KB Guide (2026)',
  titleZh: '不足 2 KB 零脚本 WhatsApp 下单按钮卡指南（2026）',
  descEn: 'Embed crisp, self-contained HTML WhatsApp Click-to-Order cards under 2,048 bytes anywhere—zero scripts, zero external requests, zero internal cost or PII leaks.',
  descZh: '将不到 2,048 字节、零外部脚本的 WhatsApp 一键下单按钮卡直接放入任何网页或目录，零外部请求、不夹带内部成本与隐私。',
  htmlEn: `
<p>Small retail owners often install a heavy 90 KiB chat-widget plugin just to render one green button that opens <code>https://wa.me/...</code>. That extra JavaScript pulls remote webfonts, drops tracking cookies, occasionally covers mobile Add-to-Cart controls, and bills monthly forever. A pure static HTML order card scoped under the <code>.wac</code> class prefix delivers the exact same clean call to action beneath 2,048 bytes with zero scripts and zero external requests.</p>
<p>This short guide compares file weights against hosted widgets, breaks down the scoped CSS layout, verifies strict entity escaping and internal cost isolation, and walks through pairing cards with JSON link bundles and 90-day revocable briefs.</p>

<h2>1. File Weight &amp; Speed Comparison Across Button Embeds</h2>
<p>Evaluated alongside <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">Google Core Web Vitals</a> and <a href="https://developer.mozilla.org/en-US/docs/Web/Performance" target="_blank" rel="noopener">MDN performance notes</a>, zero-JS static markup stays instant on every mobile connection:</p>
<table>
<thead><tr><th>Embed Approach</th><th>JavaScript Added</th><th>External Requests</th><th>Works Offline / Static?</th><th>Mobile Obstruction</th></tr></thead>
<tbody>
<tr><td>Hosted floating chat widget</td><td>45 – 120 KiB</td><td>3 – 8 calls</td><td>No</td><td>Often covers checkout</td></tr>
<tr><td>Heavy modal / popup suite</td><td>150+ KiB</td><td>5+ assets</td><td>No</td><td>Interrupts browsing</td></tr>
<tr><td>PNG banner with link</td><td>0 KiB</td><td>1 image</td><td>Yes</td><td>Blurry on retina screens</td></tr>
<tr><td><strong>ChatBench <code>.wac</code> HTML Card</strong></td><td><strong>0 KiB</strong></td><td><strong>0 requests</strong></td><td><strong>Yes — instant</strong></td><td><strong>Clean inline flow</strong></td></tr>
</tbody>
</table>

<h2>2. Compact Scoped <code>.wac</code> Structure &amp; Botanical Contrast</h2>
<p>Built under <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scoping" target="_blank" rel="noopener">MDN CSS scoping principles</a> and checked against <a href="https://www.w3.org/WAI/WCAG21/quickref/" target="_blank" rel="noopener">WCAG 2.1 contrast guidance</a>, every rule stays locked inside <code>.wac</code> so pasting never disturbs your existing theme:</p>
<table>
<thead><tr><th>Element / Class</th><th>Purpose</th><th>Practical Benefit</th></tr></thead>
<tbody>
<tr><td><code>.wac</code> wrapper</td><td>Crisp white framed box (max 340px)</td><td>Zero style collision with host pages</td></tr>
<tr><td><code>.h</code> header row</td><td>Store name + featured item title</td><td>Immediate context before tapping</td></tr>
<tr><td>Button link <code>a</code></td><td>Verified <code>https://wa.me/...</code> link</td><td>Deep emerald high-contrast tap target</td></tr>
<tr><td><code>.d</code> muted footer</td><td>Independent helper &amp; non-Meta note</td><td>Clear boundary visible everywhere</td></tr>
</tbody>
</table>

<h2>3. Pairing Visible Button Cards With JSON Link Bundles</h2>
<p>Store owners paste the ready-made HTML card onto Shopify Liquid blocks, WordPress Custom HTML blocks, or static landing pages, while developers read the matching <a href="https://datatracker.ietf.org/doc/html/rfc8259" target="_blank" rel="noopener">RFC 8259 JSON bundle</a> to store phone numbers, item names, and encoded URLs centrally. Verify syntax rules with <a href="https://faq.whatsapp.com/5913398998672934" target="_blank" rel="noopener">WhatsApp official link docs</a> and <a href="https://www.itu.int/rec/T-REC-E.164" target="_blank" rel="noopener">ITU-T E.164 formatting</a>:</p>
<table>
<thead><tr><th>Team Role</th><th>Best Artifact</th><th>Primary Use</th></tr></thead>
<tbody>
<tr><td>Shop owner / Designer</td><td>&lt;2 KB HTML <code>.wac</code> card</td><td>Drop clean inline order box anywhere</td></tr>
<tr><td>Developer / CMS Admin</td><td>Standard JSON link bundle</td><td>Batch-sync URLs across menus</td></tr>
<tr><td>Ops / Privacy Reviewer</td><td>Formula-safe UTF-8 BOM CSV</td><td>Audit opt-ins &amp; zero card hints</td></tr>
</tbody>
</table>

<h2>4. Strict XSS Escaping &amp; Zero Internal Cost Leakage</h2>
<p>User-entered business names, item labels, and pickup notes pass strict HTML entity escaping matching <a href="https://owasp.org/www-community/attacks/xss/" target="_blank" rel="noopener">OWASP XSS prevention rules</a>. Wholesale product costs, hourly support wages, Meta fees, and buyer contact lists <em>never</em> enter the generated HTML card—supporting <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR minimization</a> and <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA privacy discipline</a>:</p>
<table>
<thead><tr><th>Field Group</th><th>Present in Card?</th><th>Protection Layer</th></tr></thead>
<tbody>
<tr><td>Store name &amp; item label</td><td>Yes</td><td>Strict HTML entity escaping</td></tr>
<tr><td>Validated <code>wa.me</code> URL</td><td>Yes</td><td>Safe <code>target="_blank" rel="noopener"</code></td></tr>
<tr><td>COGS &amp; support wage</td><td><strong>Never</strong></td><td>Excluded prior to card output</td></tr>
<tr><td>Customer lists / card digits</td><td><strong>Never</strong></td><td>Blocked earlier in Tab 3 CSV scan</td></tr>
</tbody>
</table>

<h2>5. Four Quick Pre-Paste Checks Inside Tab 4</h2>
<p>Confirm four simple details before dropping any card onto a live storefront (<a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">SBA discipline</a> and <a href="https://stripe.com/pricing" target="_blank" rel="noopener">payment safety rules</a>):</p>
<table>
<thead><tr><th>Check Item</th><th>Passing Target</th><th>Where To Verify</th></tr></thead>
<tbody>
<tr><td>Uncompressed byte size</td><td>Under 2,048 bytes</td><td>WA08 green pill badge</td></tr>
<tr><td><code>&lt;script&gt;</code> tags count</td><td>0 tags</td><td>Read-only HTML code box</td></tr>
<tr><td>No-card &amp; non-Meta notice</td><td>Visible inside card</td><td>WA10 green check</td></tr>
<tr><td><code>https://wa.me/</code> link valid</td><td>7–15 digits, ≤ 2,000 chars</td><td>WA01 &amp; WA02 checks</td></tr>
</tbody>
</table>

<h2>6. High Contrast on 320px Phones, Retina Screens &amp; Print</h2>
<p>Deep botanical emerald buttons (<code>#0F6E4A</code>) with crisp white lettering sit comfortably against dark pine body text (<code>#122119</code>) on bright white surfaces. Even resized down to 320px narrow phones, enlarged to 200% zoom, or printed on office handouts, every word stays razor sharp without broken icons.</p>

<h2>7. Pairing Static Cards With 90-Day Revocable Briefs</h2>
<p>When emailing owners who prefer opening a quick web link over reading raw HTML code, click <strong>Create 90-Day Share</strong> in Tab 4. Reviewers inspect net monthly profit, order count, and URL length without signing in—and you can revoke the brief immediately whenever edits finish.</p>

<h2>8. Effortless Embedding Across Shopify, WordPress &amp; Static Sites</h2>
<p>Paste the compact snippet inside a Shopify custom Liquid section, a WordPress Custom HTML block, a Wix embed widget, or any static HTML product guide in under sixty seconds. Because there are zero build tools, third-party CDN calls, or external stylesheets, every storefront loads cleanly on slow cellular connections worldwide.</p>

<h2>9. Fast Seasonal Updates Without Waiting for Developers</h2>
<p>Whenever bakery holiday boxes rotate or florist phone lines change for peak weekends, update one input inside ChatBench, copy the regenerated under-2 KB snippet, and overwrite the live block in ten seconds—no plugin upgrades, no cache purges for giant JS bundles, and zero extra monthly billing.</p>

<h2>10. Keeping Accessibility Clear for Every Visitor</h2>
<p>Every button uses explicit descriptive wording (“Message on WhatsApp →”) paired with clear reminder copy explaining that orders open a draft message and payment cards are never requested inside chat. Screen readers, keyboard tab users, and privacy-hardened desktop browsers all parse the exact same dependable element—turning one lightweight HTML snippet into a lasting, trustworthy storefront doorway.</p>

<h2>11. Core Web Vitals &amp; Mobile Conversion Benefits of Static Order Markup</h2>
<p>When shoppers arrive on a bakery or florist product page over uneven cellular data, every additional third-party DNS lookup, font file, and JavaScript bundle delays first interaction slightly. Replacing a 90 KiB hosted chat script with a self-contained <code>.wac</code> snippet trims page weight immediately, prevents Cumulative Layout Shift caused by late-loading corner bubbles, and keeps the full tap target visible at exact pixel coordinates from frame one. On budget Android handsets and 320px narrow viewports, inline buttons avoid colliding with sticky checkout bars, cookie banners, or shipping-calculator drawers—creating a noticeably calmer, more trustworthy reading experience that lifts order-inquiry clicks without adding any monthly vendor bill.</p>

<h2>12. Clean Copy-Paste Governance &amp; Print/PDF Catalog Compatibility</h2>
<p>Store teams reusing the exact same snippet across web storefronts, Notion menus, wholesale HTML emails, and printed QR catalog flyers save hours of rework every quarter. Because every color value and spacing rule sits inline inside the <code>&lt;style&gt;</code> block scoped to <code>.wac</code>, exporting product brochures to PDF preserves crisp borders and dark emerald contrast automatically. Before pasting a card onto any new page, glance at three sanity checks in Tab 4: confirm the green WA08 badge reads below 2,048 bytes, verify zero <code>&lt;script&gt;</code> tags appear inside the preview code, and double-check that clicking the live preview opens the exact formatted <code>https://wa.me/</code> draft containing your store name, SKU title, and pickup window note with zero internal wage or margin data exposed.</p>

<h2>13. Troubleshooting CMS Sanitizers, Inline Style Stripping &amp; Dark Themes</h2>
<p>A handful of legacy blog editors strip inline <code>&lt;style&gt;</code> tags when publishing posts under basic author roles. If your card loses rounded corners or emerald button background after saving, paste the snippet inside a dedicated Custom HTML or Custom Liquid block rather than a rich-text paragraph editor. On dark-mode storefronts, the explicit white surface (<code>#fff</code>) and dark pine text (<code>#122119</code>) inside <code>.wac</code> keep every label readable without washing out contrast or inheriting faint grey body colors from the surrounding page theme. One quick preview check on desktop and a 390px mobile viewport confirms everything looks calm, legible, and ready for buyer taps immediately.</p>

<p><strong>Operational note:</strong> Exported HTML order cards are independent static snippets derived solely from user-supplied inputs. They are not affiliated with WhatsApp or Meta and send zero live messages.</p>
`,
  htmlZh: `
<p>不少小店老板只是想在网页上放一个打开 <code>https://wa.me/...</code> 的绿色下单按钮，却装了一整套 90 KiB 的第三方聊天插件，既拉取外部字体和统计脚本，又经常在手机端挡住“加入购物车”按钮，还每个月持续扣月费。改用限定在 <code>.wac</code> 类名前缀下、不到 2,048 字节的零脚本纯静态 HTML 卡片，零外部请求、不挡界面、一次生成长期可用。</p>
<p>下文对比静态按钮卡与第三方脚本插件的体积差异，拆解局部样式结构与防泄密隔离规则，并说明如何与 JSON 链接包和 90 天只读简报搭配使用。</p>

<h2>1. 按钮嵌入方式的体积与速度对比</h2>
<p>对照 <a href="https://web.dev/articles/top-cwv" target="_blank" rel="noopener">Google 核心网页性能指标</a> 与 <a href="https://developer.mozilla.org/en-US/docs/Web/Performance" target="_blank" rel="noopener">MDN 性能说明</a>，零脚本静态卡片在弱网手机也能秒开：</p>
<table>
<thead><tr><th>实现方式</th><th>新增脚本体积</th><th>外部请求数</th><th>支持静态离线</th><th>是否遮挡手机界面</th></tr></thead>
<tbody>
<tr><td>托管浮动聊天插件</td><td>45 – 120 KiB</td><td>3 – 8 次</td><td>不能</td><td>常遮挡底部结账按钮</td></tr>
<tr><td>重型弹窗营销套件</td><td>150+ KiB</td><td>5 次以上</td><td>不能</td><td>打断正常浏览</td></tr>
<tr><td>PNG 图片横幅按钮</td><td>0 KiB</td><td>1 张图片</td><td>可以</td><td>高分屏放大易发虚</td></tr>
<tr><td><strong>ChatBench <code>.wac</code> 按钮卡</strong></td><td><strong>0 KiB</strong></td><td><strong>0 次请求</strong></td><td><strong>可以 — 瞬时</strong></td><td><strong>内联排版零遮挡</strong></td></tr>
</tbody>
</table>

<h2>2. 精简 <code>.wac</code> 局部样式与清晰对比度</h2>
<p>依据 <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scoping" target="_blank" rel="noopener">MDN 作用域样式规范</a> 与 <a href="https://www.w3.org/WAI/WCAG21/quickref/" target="_blank" rel="noopener">WCAG 2.1 对比度参考</a>，全部选择器限定在 <code>.wac</code> 前缀内，放进任何网页都不会影响周边标题和按钮：</p>
<table>
<thead><tr><th>元素 / 类名</th><th>展示作用</th><th>实用优点</th></tr></thead>
<tbody>
<tr><td><code>.wac</code> 根容器</td><td>纯白圆角卡片（最宽 340px）</td><td>绝不干扰网站原有样式</td></tr>
<tr><td><code>.h</code> 顶部横排</td><td>商家名称与商品标题</td><td>点击前一眼看清对象</td></tr>
<tr><td>按钮链接 <code>a</code></td><td>核验过的 <code>https://wa.me/...</code></td><td>深翡翠绿高对比易点击</td></tr>
<tr><td><code>.d</code> 底部小字</td><td>独立工具与非 Meta 声明</td><td>清晰划出合规使用边界</td></tr>
</tbody>
</table>

<h2>3. 可见按钮卡与标准 JSON 链接包同源维护</h2>
<p>老板或设计把静态卡片放进 Shopify、WordPress 或静态活动页，开发人员读取配套的 <a href="https://datatracker.ietf.org/doc/html/rfc8259" target="_blank" rel="noopener">RFC 8259 JSON 链接包</a> 统一维护号码与预填文本。交接时再核对 <a href="https://faq.whatsapp.com/5913398998672934" target="_blank" rel="noopener">WhatsApp 官方链接说明</a> 与 <a href="https://www.itu.int/rec/T-REC-E.164" target="_blank" rel="noopener">ITU-T E.164 规范</a>：</p>
<table>
<thead><tr><th>团队角色</th><th>最适合产物</th><th>核心用途</th></tr></thead>
<tbody>
<tr><td>店长 / 页面设计</td><td>不足 2 KB HTML <code>.wac</code> 卡</td><td>任意网页秒放内联下单入口</td></tr>
<tr><td>开发 / 建站维护</td><td>标准 JSON 链接包</td><td>批量同步多页面号码与文案</td></tr>
<tr><td>运营 / 隐私复核</td><td>防公式 UTF-8 BOM CSV</td><td>确认无退订误发与卡号残留</td></tr>
</tbody>
</table>

<h2>4. 严格实体转义，绝不夹带内部成本与隐私</h2>
<p>商家名称与商品标题写入 HTML 前均遵循 <a href="https://owasp.org/www-community/attacks/xss/" target="_blank" rel="noopener">OWASP XSS 防护规范</a> 执行转义。进货成本、客服时薪、平台消息费与客户电话名单<strong>永远不会</strong>进入卡片代码，契合 <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR 最小化原则</a> 与 <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA 隐私要求</a>：</p>
<table>
<thead><tr><th>字段类别</th><th>是否出现在卡片</th><th>安全保护</th></tr></thead>
<tbody>
<tr><td>商家名与商品名</td><td>包含</td><td>严格 HTML 实体转义</td></tr>
<tr><td>合规 <code>wa.me</code> 链接</td><td>包含</td><td>安全 <code>rel="noopener"</code> 外链</td></tr>
<tr><td>进货成本与客服时薪</td><td><strong>绝不包含</strong></td><td>生成阶段彻底隔离剔除</td></tr>
<tr><td>客户名单与银行卡号</td><td><strong>绝不包含</strong></td><td>第 3 页签提前拦截</td></tr>
</tbody>
</table>

<h2>5. 粘贴上线前的四项快速自检</h2>
<p>配合 <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">SBA 成本管理</a> 与 <a href="https://stripe.com/pricing" target="_blank" rel="noopener">安全收款常识</a> 核对以下四项：</p>
<table>
<thead><tr><th>检查项</th><th>合格标准</th><th>查看位置</th></tr></thead>
<tbody>
<tr><td>未压缩字节大小</td><td>低于 2,048 字节</td><td>WA08 绿标数值</td></tr>
<tr><td>脚本标签数量</td><td>0 处</td><td>只读 HTML 代码框</td></tr>
<tr><td>禁收卡号与非 Meta 提示</td><td>卡片内清晰可见</td><td>WA10 绿标通过</td></tr>
<tr><td><code>https://wa.me/</code> 有效性</td><td>7–15 位数字，≤ 2,000 字符</td><td>WA01 与 WA02 通过</td></tr>
</tbody>
</table>

<h2>6. 兼顾 320px 窄屏手机、高清屏与黑白打印</h2>
<p>深植物翡翠绿按钮（<code>#0F6E4A</code>）搭配纯白文字，落在白底深松墨字（<code>#122119</code>）的卡片里，就算缩小到 320px 手机屏幕、放大两倍阅读或印在活动传单上，文字与按钮边界依然利落清楚。</p>

<h2>7. 搭配 90 天可撤回只读简报顺畅沟通</h2>
<p>如果店长习惯在手机上直接点开链接查看要点，只需点击第 4 页签的“生成 90 天简报”。无需登录即可查阅月净利、预计单量和链接长度，确认完毕随时一键撤回。</p>

<h2>8. 几秒放进 Shopify、WordPress 与静态页面</h2>
<p>在 Shopify 自定义 Liquid 区块、WordPress 自定义 HTML 区块、Wix 代码框或静态活动页里直接粘贴即可生效，不依赖任何构建工具或外部 CDN 资源。</p>

<h2>9. 节日换款换号码，十秒完成全部刷新</h2>
<p>每逢节日礼盒上新或门店周末更换值班号码，在工作台里改完数字立刻复制全新不到 2 KB 代码覆盖上去就行，省去升级重型插件和反复等开发的麻烦。</p>

<h2>10. 清晰无障碍文案，兼顾各类浏览器与读屏工具</h2>
<p>按钮采用直观明确的动作提示（“Message on WhatsApp →”），并在卡片内写明点击只打开预填草稿、绝不在聊天里收取银行卡号。读屏软件、键盘导航和注重隐私的浏览器都能一致准确地读取，长期可靠省心。</p>

<h2>11. 去掉重型脚本后，手机加载更快、排版更稳</h2>
<p>用手机流量打开商品页时，多加载一个 90 KiB 的第三方聊天脚本，往往伴随额外域名解析、字体下载和脚本执行，不仅拖慢首屏响应，还容易在页面加载完后突然跳出一个浮动气泡引起画面跳动。换成内联 <code>.wac</code> 静态卡片后，首屏就稳定落在准确位置上，零跳动、零额外网络请求；在 320px 小屏手机上也不会和底部购买栏、运费提示或隐私横幅打架，买家浏览起来清爽安心，点进聊天咨询的比例自然更稳，同时省掉一笔长期月费。</p>

<h2>12. 网页、电子目录与 PDF 报价单一套代码通用</h2>
<p>许多批发和花艺团队除了放在官网商品页，还需要把同款下单入口放进活动专题页、HTML 客户邮件和可打印报价单里。由于 <code>.wac</code> 的配色、圆角和间距都收在局部样式块里，导出成 PDF 文档或黑白打印时依然保留清晰边界与深翡翠绿高对比度。每次粘贴到新页面前，只需顺手看一眼第 4 页签的三项结果：确认 WA08 字节数小于 2,048 字节、代码框里零脚本标签，以及点击按钮确实弹出包含商家名、商品名和自提备注的 <code>https://wa.me/</code> 草稿，且没有带出任何内部成本或人工工资数字。</p>

<h2>13. 解决编辑器过滤样式与深色背景对比度问题</h2>
<p>少数老旧博客编辑器在普通富文本段落模式下会过滤内联 <code>&lt;style&gt;</code> 标签。如果保存后发现按钮变成普通蓝色文字链接，只需改放进专门的自定义 HTML 或 Custom Liquid 区块即可恢复完整外观。此外，哪怕官网本身使用深色背景，卡片自带的白底（<code>#fff</code>）与深松墨字（<code>#122119</code>）依然能让标题和按钮清楚醒目，不会受外层浅灰字色干扰。发布前在电脑与手机各预览一眼，稳妥上线。</p>

<p><strong>使用边界说明：</strong>导出的 HTML 按钮卡为独立静态代码，仅依据用户填报信息生成，与 WhatsApp 或 Meta 无任何隶属关系，且不发送任何真实消息。</p>
`,
  faqsEn: [
    ['How large is a ChatBench HTML order button card?', 'Roughly 850 to 1,100 bytes uncompressed—less than half the 2,048-byte cap, with zero external assets or scripts.'],
    ['Will .wac styles conflict with my existing website CSS?', 'No. All selectors are strictly scoped beneath the .wac class prefix.'],
    ['Does the card leak support wages, COGS, or customer phones?', 'Never. Internal cost assumptions and CSV rows are completely excluded from card output.'],
    ['Is HTML text escaped against special characters?', 'Yes. Every user-supplied label passes strict HTML entity escaping before rendering.'],
    ['Can I drop the card into Shopify or WordPress without plugins?', 'Yes. Paste it into a Shopify Custom Liquid block or WordPress Custom HTML block directly.'],
    ['Does the card send tracking pixels to Meta or third parties?', 'Zero trackers and zero external calls exist anywhere inside generated cards.'],
  ],
  faqsZh: [
    ['一张 ChatBench 下单按钮卡有多大？', '未压缩约 850 至 1,100 字节，不到 2 KB 上限的一半，零外部资源与零脚本。'],
    ['放进现有网站会不会打乱原有样式？', '不会。全部样式都限定在 .wac 类名前缀内部。'],
    ['卡片里会不会泄露客服工资、成本或客户名单？', '绝不会。内部成本与表格名单在生成阶段完全隔离剔除。'],
    ['商品名里带有引号或尖括号会报错吗？', '不会。输出前都会经过严格的 HTML 实体转义。'],
    ['不装插件能直接放进 Shopify 或 WordPress 吗？', '可以。直接粘贴进 Shopify 自定义 Liquid 或 WordPress 自定义 HTML 区块即可。'],
    ['卡片里包含给 Meta 或第三方的统计追踪代码吗？', '完全不包含，零追踪代码、零外部请求。'],
  ],
};
