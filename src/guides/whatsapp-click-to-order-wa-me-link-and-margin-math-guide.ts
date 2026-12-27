export default {
  slug: 'whatsapp-click-to-order-wa-me-link-and-margin-math-guide',
  titleEn: 'WhatsApp Click-to-Order wa.me Link & Support-Labor Profit Math Guide (2026)',
  titleZh: 'WhatsApp 一键下单 wa.me 链接与客服人工净利核算指南（2026）',
  descEn: 'Build clean WhatsApp wa.me order links, deduct real chat-handling wages and Meta template fees, and verify which product tickets actually earn net profit in chat sales.',
  descZh: '规范生成 WhatsApp wa.me 预填下单链接，扣除真实客服人工耗时与消息模板费，算清哪些商品适合在聊天窗口里接单赚钱。',
  htmlEn: `
<p>Direct messaging feels personal, warm, and fast—until a busy bakery or boutique receives eighty daily WhatsApp inquiries asking the same three questions about size, pickup time, and delivery zip code. Without pre-filled <code>wa.me</code> links and honest support-labor accounting, owners celebrate big gross order totals while quietly spending two full staff shifts answering messages that barely cover packaging and wages. Reviewing <a href="https://faq.whatsapp.com/5913398998672934" target="_blank" rel="noopener">WhatsApp official Click-to-Chat syntax</a> alongside <a href="https://business.whatsapp.com/products/platform-pricing" target="_blank" rel="noopener">Meta conversation pricing tiers</a> shows why structured intake beats open-ended chatting.</p>
<p>This guide explains exact pre-filled order URL design, walks through real support-labor net-profit math per order, compares catalog profiles suited for chat sales versus self-checkout, and keeps every calculation local inside browser memory with zero third-party credentials.</p>

<h2>1. Anatomy of a Clean Pre-Filled Order Message</h2>
<p>Every open-ended “Hi” forces three slow back-and-forth turns before a clerk even learns what the customer wants to buy. Including business name, product title, quantity, and pickup preference inside one compact link trims reply time in half immediately:</p>
<table>
<thead><tr><th>Message Slot</th><th>Weak Inquiry</th><th>Structured wa.me Pre-Fill</th><th>Time Saved</th></tr></thead>
<tbody>
<tr><td>Greeting</td><td>“Hello”</td><td>“Hi Meadow Crust Bakery,”</td><td>Eliminates store-check confusion</td></tr>
<tr><td>Item &amp; Qty</td><td>“Is bread available?”</td><td>“I would like to order 2x Sourdough Weekend Box.”</td><td>Saves 2–3 clarification replies</td></tr>
<tr><td>Logistics</td><td>(left blank)</td><td>“Note: Pickup Saturday before 11am”</td><td>Confirms fulfillment slot instantly</td></tr>
<tr><td>Payment boundary</td><td>(never put card info)</td><td>Send official hosted payment link separately</td><td>Avoids card-data exposure in chat</td></tr>
</tbody>
</table>

<h2>2. Real Chat Commerce Net-Profit Formula</h2>
<p>Chat-based selling carries one hidden expense that automated website checkout rarely feels: human minutes spent reading, checking stock, quoting shipping, and confirming pickup. Apply <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">SBA small-business finance checks</a> and <a href="https://stripe.com/pricing" target="_blank" rel="noopener">hosted payment processing benchmarks</a> before expanding chat sales:</p>
<table>
<thead><tr><th>Formula Term</th><th>Definition</th><th>Local Bakery Preset</th></tr></thead>
<tbody>
<tr><td>Monthly Gross Revenue</td><td>Monthly Orders × Avg Order Value</td><td>190 × $46 = $8,740</td></tr>
<tr><td>Gross Product Profit</td><td>Gross Revenue × Gross Margin %</td><td>$8,740 × 58% = $5,069</td></tr>
<tr><td>Support Labor Cost</td><td>Orders × (Handle Min / 60) × Hourly Wage</td><td>190 × (4/60) × $22 = $279</td></tr>
<tr><td>Template Message Fees</td><td>Orders × Per-Order Template Fee</td><td>190 × $0.04 = $7.60</td></tr>
<tr><td>Net Profit / Order</td><td>(Gross Profit − Labor − Fees) ÷ Orders</td><td>$25.17 / order kept</td></tr>
</tbody>
</table>

<h2>3. Which Businesses Actually Profit From Chat-First Ordering</h2>
<p>Low-ticket impulse items with 25% margins rarely survive ten minutes of manual chatting. Custom cakes, seasonal florists, local catering trays, and B2B wholesale packs thrive because buyers genuinely need brief reassurance before paying hosted invoices. Compare <a href="https://apps.shopify.com/chatix-livechat-marketing-automations" target="_blank" rel="noopener">Ctx WhatsApp listings</a> and <a href="https://woocommerce.com/products/order-on-whatsapp-for-woocommerce" target="_blank" rel="noopener">WooCommerce Order on WhatsApp</a> profiles:</p>
<table>
<thead><tr><th>Store Category</th><th>Typical AOV</th><th>Target Handle Time</th><th>Chat Fit</th><th>Recommended Checkout</th></tr></thead>
<tbody>
<tr><td>Local bakery / catering</td><td>$40 – $120</td><td>3 – 5 min</td><td>Strong</td><td>Hosted invoice or counter pay</td></tr>
<tr><td>Custom florist / gifts</td><td>$75 – $180</td><td>5 – 8 min</td><td>Strong</td><td>Hosted payment link after confirmation</td></tr>
<tr><td>B2B wholesale packs</td><td>$250 – $900</td><td>8 – 12 min</td><td>Very strong</td><td>Net-terms invoice / ACH link</td></tr>
<tr><td>Low-margin commodity</td><td>$12 – $22</td><td>4+ min</td><td>Weak</td><td>Standard self-serve web cart</td></tr>
</tbody>
</table>

<h2>4. Hard Payment Safety Rule: Never Collect Card Digits in Chat</h2>
<p>Asking a customer to type a sixteen-digit credit card number, expiration date, or security code inside any messaging app breaks basic <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS data-handling standards</a> and exposes both merchant and buyer to fraud risk. Always send a verified hosted checkout URL from your payment processor after confirming item availability inside chat. Verify privacy terms against <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR consent principles</a>, <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA rules</a>, and <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener">FTC transparency guidance</a>:</p>
<table>
<thead><tr><th>Payment Action</th><th>Allowed in WhatsApp?</th><th>Safe Alternative</th></tr></thead>
<tbody>
<tr><td>Typing 16-digit card / CVV</td><td><strong>Never</strong></td><td>Official hosted checkout URL</td></tr>
<tr><td>Sharing order summary text</td><td>Yes</td><td>Pre-filled SKU &amp; qty message</td></tr>
<tr><td>Sending pickup time window</td><td>Yes</td><td>Structured note field</td></tr>
<tr><td>Broadcasting without opt-in</td><td><strong>Never</strong></td><td>Verified opted_in contact list</td></tr>
</tbody>
</table>

<h2>5. Five Quick Ways to Cut Chat Handle Time in Half</h2>
<p>Review <a href="https://www.w3.org/WAI/WCAG21/quickref/" target="_blank" rel="noopener">W3C clarity standards</a>, <a href="https://baymard.com/research/checkout-usability" target="_blank" rel="noopener">checkout friction studies</a>, and <a href="https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts" target="_blank" rel="noopener">FCC messaging rules</a> to keep replies brief and respectful:</p>
<table>
<thead><tr><th>Operational Tactic</th><th>Minutes Saved / Order</th><th>Why It Works</th></tr></thead>
<tbody>
<tr><td>Pre-fill exact SKU &amp; qty</td><td>1.5 – 2.5 min</td><td>Skips blank greetings completely</td></tr>
<tr><td>Post daily pickup hours</td><td>0.5 – 1.0 min</td><td>Prevents repetitive scheduling chats</td></tr>
<tr><td>Keep 5 canned FAQ replies</td><td>1.0 – 1.5 min</td><td>Instant allergy, shipping &amp; return notes</td></tr>
<tr><td>Link official invoice page</td><td>1.0 min</td><td>Zero manual bank-transfer follow-ups</td></tr>
<tr><td>Audit opt-in CSV weekly</td><td>Prevents complaints</td><td>Protects business number health</td></tr>
</tbody>
</table>

<h2>6. Respecting Business Hours &amp; Automated Away Notes</h2>
<p>Local retailers taking orders via chat quickly discover customers message at 10:30 PM expecting instant confirmation. Pair every structured <code>wa.me</code> link with a clear reply-window expectation right inside your page button description (for example “Replies daily 9am–6pm”). Clear boundaries prevent frustrated duplicate messages and protect small teams from evening burnout while maintaining warm, reliable service during posted operating hours.</p>

<h2>7. When to Pair Chat Intake With Standard Web Checkout</h2>
<p>Chat-first ordering excels when personalization, lead times, or pickup coordination matter more than speed. Once a single repeat product generates forty identical orders per week with zero questions asked, move that SKU onto a standard one-click web checkout while keeping WhatsApp strictly for bespoke requests, bulk quotes, and event orders. Reviewing handle-time profit inside CartBench or ChatBench each quarter shows immediately which SKUs belong in chat versus automated carts.</p>

<h2>8. Avoiding Informal Chat Record Chaos</h2>
<p>Relying strictly on scrolling message threads to track weekend pickups invites forgotten cakes and double-booked bouquets. Copy confirmed rows into a structured eight-column spreadsheet (<code>row_id, sku_or_label, e164_phone, prefill_text, consent_status, order_value, hours_window, note</code>) and run a fast local audit inside ChatBench Tab 3 every Friday morning. You spot duplicates, missing labels, and stray contact notes in seconds before weekend prep begins.</p>

<h2>9. Quarterly Support-Wage Stress Test</h2>
<p>Whenever minimum wage adjustments or holiday temp hires raise hourly support costs, reopen ChatBench Tab 1 and raise hourly wage and average handle minutes slightly. Confirm every product line still clears positive net profit per order—preventing silent losses during busy seasonal surges when chat volume doubles overnight.</p>

<h2>10. Keeping Multi-Channel Links Consistent Across Storefronts</h2>
<p>Shops placing order buttons on Instagram bios, Google Business profiles, printed flyers, and WordPress product pages frequently end up with three different phone numbers and outdated holiday greetings circulating simultaneously. Maintaining one clean JSON link bundle exported from ChatBench Tab 4 plus a compact under-2 KB HTML card keeps every storefront link synchronized in under two minutes whenever hours, menus, or seasonal SKUs change.</p>

<h2>11. Worked Margin Walk-Through: Comparing Bakery, Florist &amp; Wholesale Tickets</h2>
<p>Numbers make trade-offs obvious immediately. Consider a neighborhood bakery handling 190 monthly orders at a $46 average order value and 58% gross margin. Gross product profit reaches $5,069 before support time. At 4 minutes per order and $22/hour staff pay, chat handling costs $279 per month, while optional template reminders add $7.60. Subtracting both expenses leaves $4,782 net profit, or $25.17 kept per order (a healthy 54.7% net margin). Now compare a low-ticket sticker shop selling $16 packs at 40% gross margin ($6.40 gross profit) when buyers ask 7 minutes of sizing questions at $24/hour ($2.80 labor) plus payment processing fees: net margin collapses below $3 per box before shipping errors or returns. That single calculation explains why structured pre-filled intake helps bakers, florists, and B2B pack sellers earn strong returns while pushing low-ticket commodities straight back to automated carts.</p>

<h2>12. Handling Refunds, Cancellations &amp; Special Dietary Notes Cleanly</h2>
<p>One hidden time sink in chat commerce happens after payment—when a shopper asks to swap walnut cake for gluten-free almond sponge or moves Saturday pickup to Sunday noon. Establish a simple three-line confirmation policy right below your order link: state your change cutoff window (for example 24 hours before baking), list clear allergen disclosure requirements, and log every finalized alteration inside the spreadsheet note column before the kitchen prints prep tickets. Written pickup confirmations prevent costly remakes, avoid polite misunderstandings on busy holiday mornings, and give small owners a clean paper trail without paying monthly enterprise CRM fees. Checking real handle minutes once a month keeps staff calm, prices honest, and every recurring custom order comfortably profitable.</p>

<p><strong>Operational note:</strong> ChatBench is an independent planning and link-formatting utility not affiliated with WhatsApp or Meta. All profit figures are indicative estimates; ChatBench sends zero live messages and never certifies TCPA, GDPR, or Meta Business Policy compliance.</p>
`,
  htmlZh: `
<p>聊天接单听起来亲切又快速，但只要面包坊、花艺店或定制商家每天收到八十条“有货吗”“怎么自提”“能送吗”，很快就会发现时间全耗在了重复问答上。没有预先填好商品信息的 <code>wa.me</code> 链接，也没算清客服人工耗时，表面上看成交额挺热闹，扣完包装、运费和人工工资后其实没剩多少利润。结合 <a href="https://faq.whatsapp.com/5913398998672934" target="_blank" rel="noopener">WhatsApp 官方一键聊天说明</a> 与 <a href="https://business.whatsapp.com/products/platform-pricing" target="_blank" rel="noopener">Meta 官方会话计费档位</a>，提前规范接单入口比事后拼命回消息划算得多。</p>
<p>下文拆解实用的预填订单结构、扣除人工与模板费后的净利润公式、哪些品类真正适合聊天接单，并说明如何守住“绝不在聊天里收银行卡号”的安全底线。</p>

<h2>1. 规范的预填下单消息该放进哪些字段</h2>
<p>一句空泛的“你好”会让店员来回问三四轮才能搞清楚买家想要哪款商品、要几个、什么时候取。把下面四项提前写进链接，当场就能省掉一半沟通时间：</p>
<table>
<thead><tr><th>消息位置</th><th>低效提问</th><th>规范 wa.me 预填模板</th><th>节省效果</th></tr></thead>
<tbody>
<tr><td>开场问候</td><td>“在吗”</td><td>“Hi Meadow Crust Bakery,”</td><td>确认没发错商家</td></tr>
<tr><td>商品与数量</td><td>“面包还有吗？”</td><td>“我想预订 2 份 Sourdough Weekend Box。”</td><td>少问 2–3 轮细节</td></tr>
<tr><td>自提或交货</td><td>（留空）</td><td>“备注：周六 11 点前到店自提”</td><td>立刻确定履约窗口</td></tr>
<tr><td>收款安全线</td><td>（严禁填卡号）</td><td>确认库存后另发官方加密付款链接</td><td>杜绝隐私泄露隐患</td></tr>
</tbody>
</table>

<h2>2. 扣除人工与消息费的真实净利润公式</h2>
<p>聊天接单比网站自助结账多出一笔很实在的开销——店员看消息、查库存、核对配送地址所花的时间。参照 <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">SBA 财务核算原则</a> 与 <a href="https://stripe.com/pricing" target="_blank" rel="noopener">主流收款费率</a>：</p>
<table>
<thead><tr><th>计算项</th><th>定义说明</th><th>精品烘焙坊示例</th></tr></thead>
<tbody>
<tr><td>月总成交额</td><td>月聊天单数 × 平均客单价</td><td>190 × $46 = $8,740</td></tr>
<tr><td>商品毛利额</td><td>月总成交额 × 毛利率</td><td>$8,740 × 58% = $5,069</td></tr>
<tr><td>客服人工成本</td><td>单数 × (处理分钟 / 60) × 时薪</td><td>190 × (4/60) × $22 = $279</td></tr>
<tr><td>模板消息费用</td><td>单数 × 单笔模板费</td><td>190 × $0.04 = $7.60</td></tr>
<tr><td>单笔真实净利</td><td>(毛利 − 人工 − 消息费) ÷ 单数</td><td>平均每单净赚 $25.17</td></tr>
</tbody>
</table>

<h2>3. 哪些生意最适合走 WhatsApp 聊天接单</h2>
<p>客单价只有十几美元、毛利又薄的标品，只要店员多聊几分钟就会亏钱；反观定制蛋糕、手绑花束、团餐礼盒与批发报价，买家本来就需要简单确认交期和细节，聊天成交率非常高。可对照 <a href="https://apps.shopify.com/chatix-livechat-marketing-automations" target="_blank" rel="noopener">Ctx 扩展</a> 与 <a href="https://woocommerce.com/products/order-on-whatsapp-for-woocommerce" target="_blank" rel="noopener">WooCommerce 下单插件</a> 的典型商家：</p>
<table>
<thead><tr><th>商家类型</th><th>常见客单价</th><th>目标处理时长</th><th>适合程度</th><th>推荐收款方式</th></tr></thead>
<tbody>
<tr><td>本地烘焙 / 简餐预订</td><td>$40 – $120</td><td>3 – 5 分钟</td><td>很适合</td><td>官方付款链接或到店支付</td></tr>
<tr><td>定制花艺 / 伴手礼</td><td>$75 – $180</td><td>5 – 8 分钟</td><td>很适合</td><td>确认档期后发加密结账页</td></tr>
<tr><td>B2B 批发整箱询单</td><td>$250 – $900</td><td>8 – 12 分钟</td><td>非常适合</td><td>正式账单链接 / 对公转账</td></tr>
<tr><td>低毛利走量标品</td><td>$12 – $22</td><td>4 分钟以上</td><td>不推荐</td><td>普通网站自助购物车</td></tr>
</tbody>
</table>

<h2>4. 安全底线：严禁在聊天窗口直接收集银行卡号</h2>
<p>让顾客把十六位银行卡号、有效期或安全码直接打进聊天窗口，严重违背基本的 <a href="https://www.pcisecuritystandards.org/standards/pci-dss/" target="_blank" rel="noopener">PCI DSS 支付安全常识</a>，对买卖双方都风险极大。确认有货后，务必改为发送正规支付服务商托管的结账链接。同时也需留意 <a href="https://gdpr.eu/what-is-gdpr/" target="_blank" rel="noopener">GDPR 同意原则</a>、<a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener">CCPA 隐私要求</a> 与 <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener">FTC 清晰告知指引</a>：</p>
<table>
<thead><tr><th>聊天操作</th><th>是否允许</th><th>安全替代办法</th></tr></thead>
<tbody>
<tr><td>让顾客发卡号 / 安全码</td><td><strong>绝对禁止</strong></td><td>发送官方托管付款页链接</td></tr>
<tr><td>预填商品名称和数量</td><td>允许</td><td>用规范链接自动带入</td></tr>
<tr><td>填写自提时间备注</td><td>允许</td><td>简短纯文本说明</td></tr>
<tr><td>向未同意客户群发推广</td><td><strong>绝对禁止</strong></td><td>先审核 <code>opted_in</code> 状态</td></tr>
</tbody>
</table>

<h2>5. 把单笔客服时长砍掉一半的五个实用做法</h2>
<p>参考 <a href="https://www.w3.org/WAI/WCAG21/quickref/" target="_blank" rel="noopener">W3C 清晰可读标准</a>、<a href="https://baymard.com/research/checkout-usability" target="_blank" rel="noopener">结账体验研究</a> 与 <a href="https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts" target="_blank" rel="noopener">FCC 消息授权规则</a>：</p>
<table>
<thead><tr><th>改进动作</th><th>预计每单省时</th><th>起效原因</th></tr></thead>
<tbody>
<tr><td>链接自动预填商品与数量</td><td>1.5 – 2.5 分钟</td><td>告别无效“你好/在吗”拉锯</td></tr>
<tr><td>按钮旁写清营业自提时段</td><td>0.5 – 1.0 分钟</td><td>减少重复问几点关门</td></tr>
<tr><td>备好 5 条常见问答短句</td><td>1.0 – 1.5 分钟</td><td>秒回过敏原、运费与退换</td></tr>
<tr><td>确认后直发官方付款页</td><td>1.0 分钟</td><td>省掉人工反复核对转账</td></tr>
<tr><td>每周审核一次订阅表格</td><td>减少投诉封号</td><td>保护商家官方号码健康</td></tr>
</tbody>
</table>

<h2>6. 写清回复营业时段，保护小团队作息</h2>
<p>顾客经常在晚上十一点发消息询问明天能不能取货。在网页按钮旁加上一句明确提示（例如“每日 9:00–18:00 回复确认”），配合工具里的静默时段提醒，既让买家安心，也防止小店员被深夜消息消耗精力。</p>

<h2>7. 标品走网页自助，定制走聊天接单</h2>
<p>当某一款常规商品每周都能零咨询卖出四十单时，就该把它移回标准网页购物车；把 WhatsApp 留给真正需要沟通尺寸、配色、祝福语和批量的高毛利订单，人效立刻高出一个台阶。</p>

<h2>8. 别靠翻聊天记录备货，每周整理成八列规范表格</h2>
<p>周末高峰如果全靠在手机里往上翻聊天记录统计订单，很容易漏掉一盒蛋糕或写错取货时间。每周五把确认好的订单按八列格式放进 ChatBench 第 3 页签在本地快速审核一遍，重复行、漏填项和异常号码几秒钟就能清干净。</p>

<h2>9. 旺季兼职加薪时，及时重算单笔利润</h2>
<p>每次调整时薪或旺季雇佣临时客服，记得打开工作台第 1 页签把时薪和处理时长适当调高，确认每一类聊天商品扣除人工后依然稳稳赚钱。</p>

<h2>10. 统一管理各渠道下单链接，改菜单不用到处找</h2>
<p>不少小店把不同时期拼好的聊天链接分散放在社交媒体简介、电子菜单、名片二维码和网站页面上，结果换电话或调营业时间时漏改好几处。从 ChatBench 第 4 页签统一导出精简 JSON 链接包和不到 2 KB 的按钮卡片，两分钟即可全部同步换新。</p>

<h2>11. 三类真实商家算账示例：看清高毛利与低客单差异</h2>
<p>直接套数字最直观。以社区精品烘焙坊为例：每月接 190 笔聊天订单，平均客单价 $46，商品毛利率 58%，商品毛利达到 $5,069。假设店员平均每单处理 4 分钟、时薪 $22，每月聊天人工支出约 $279，再扣掉 $7.60 模板费，净利仍有约 $4,782，折合每单净留 $25.17（净利率约 54.7%）。反观另一家只卖 $16 平价小物、毛利 40%（每单毛利 $6.40）的小店，如果买家每单都要问 7 分钟尺码和发货时间，按时薪 $24 计算光客服时间就要花 $2.80，再扣除收款手续费和售后成本，真正落到手里的利润连 $3 都不到。把高客单定制、礼盒与批发留给聊天接单，把平价标品交给网页自助购物车，门店人效和利润立刻拉开差距。</p>

<h2>12. 改单、取消与过敏备注提前写清楚</h2>
<p>聊天接单最耗时间的往往不是成交前，而是付款后顾客临时想把核桃款换成无麸质款、或者把周六自提改到周日下午。建议直接在网页按钮下方写明三句简洁规则：允许修改的截止时间（如出餐前 24 小时）、常见过敏原提示，以及收到官方付款链接后才算正式排单。每次确认改单顺手更新表格备注列，厨房备货不容易出错，节日高峰也能保持从容稳健。</p>

<p><strong>使用边界说明：</strong>ChatBench 为独立的链接格式与利润规划工具，与 WhatsApp 或 Meta 无任何隶属关系；所有利润数字仅供参考估算，不代发任何消息，也不构成 TCPA、GDPR 或 Meta 政策合规认证。</p>
`,
  faqsEn: [
    ['Does ChatBench send WhatsApp messages directly?', 'No. It formats official wa.me links, models support-labor profit, and audits CSV files locally inside your browser tab.'],
    ['Is ChatBench affiliated with WhatsApp or Meta?', 'No. ChatBench is an independent planning and link-formatting utility.'],
    ['Should I ever collect credit card digits in WhatsApp chat?', 'Never. Always share an official hosted checkout link from your payment processor after confirming item availability.'],
    ['Why include support labor in WhatsApp profit calculations?', 'Human minutes replying to sizing, stock, and pickup messages consume real hourly wages on every order.'],
    ['What belongs in a structured pre-filled wa.me link?', 'Business name, exact SKU or item title, quantity, and brief pickup or delivery timing notes.'],
    ['Can I export a reusable button snippet for my website?', 'Yes. Tab 4 exports a zero-JS HTML card under 2,048 bytes alongside a structured JSON config.'],
  ],
  faqsZh: [
    ['ChatBench 会自动帮我发送 WhatsApp 消息吗？', '不会。本工具只在本地浏览器生成规范 wa.me 链接、核算客服人工净利润并审核 CSV 表格。'],
    ['ChatBench 与 WhatsApp 或 Meta 有合作隶属关系吗？', '没有，本产品为完全独立的链接格式与利润规划工具。'],
    ['能不能让顾客直接在聊天窗口发银行卡号付款？', '绝对不能。确认库存后请务必发送正规支付平台托管的加密付款链接。'],
    ['为什么核算聊天接单利润时要扣客服人工？', '每单花在查库存、回尺码、约取货上的几分钟都是真金白银的工资支出。'],
    ['一条好用的预填下单链接最好包含哪些内容？', '商家名称、具体商品名、数量，以及简单的自提或配送时间备注。'],
    ['能导出直接放到网站上的轻量按钮代码吗？', '可以。第 4 页签支持导出不到 2 KB 的零脚本 HTML 卡片和标准 JSON 配置。'],
  ],
};
