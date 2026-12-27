/**
 * ChatBench 业务预设场景与干净 / 异常示例 CSV 数据。
 */
export const PRESETS = [
  {
    id: 'local-bakery',
    labelEn: 'Local Bakery',
    labelZh: '精品烘焙坊',
    businessName: 'Meadow Crust Bakery',
    phone: '+1 415 555 0194',
    productName: 'Sourdough Weekend Box',
    quantity: 2,
    noteText: 'Pickup Saturday before 11am',
    monthlyOrders: 190,
    avgOrderUsd: 46,
    grossMarginPct: 58,
    handleMinutes: 4,
    hourlyWageUsd: 22,
    templateFeeUsd: 0.04,
    consentPct: 94,
    attachNotice: true,
  },
  {
    id: 'custom-florist',
    labelEn: 'Custom Florist',
    labelZh: '定制花艺店',
    businessName: 'Fern & Stem Florals',
    phone: '+44 20 7946 0182',
    productName: 'Seasonal Hand-Tied Bouquet',
    quantity: 1,
    noteText: 'Pastel palette with gift card note',
    monthlyOrders: 120,
    avgOrderUsd: 88,
    grossMarginPct: 62,
    handleMinutes: 7,
    hourlyWageUsd: 24,
    templateFeeUsd: 0.05,
    consentPct: 91,
    attachNotice: true,
  },
  {
    id: 'wholesale-apparel',
    labelEn: 'Wholesale Apparel',
    labelZh: '服饰批发商',
    businessName: 'Harbor Loom Trade',
    phone: '+65 6123 4567',
    productName: 'Cotton Tee 50-Pack (S-XL)',
    quantity: 3,
    noteText: 'Share invoice link via official checkout',
    monthlyOrders: 65,
    avgOrderUsd: 390,
    grossMarginPct: 44,
    handleMinutes: 11,
    hourlyWageUsd: 28,
    templateFeeUsd: 0.06,
    consentPct: 96,
    attachNotice: true,
  },
];

export const CLEAN_CSV = `row_id,sku_or_label,e164_phone,prefill_text,consent_status,order_value,hours_window,note
WA-101,Sourdough Weekend Box,+14155550194,Hi Meadow Crust I want 2 Sourdough Weekend Boxes,opted_in,46,24,Saturday pickup slot
WA-102,Brioche 6-Pack,+14155550194,Hi please hold 1 Brioche 6-Pack for Friday,opted_in,28,12,Pay at counter or link
WA-103,Bouquet Small,+442079460182,Ordering 1 seasonal bouquet for Tuesday,opted_in,64,24,Standard ribbon wrap
WA-104,Bouquet Deluxe,+442079460182,Requesting 1 deluxe bouquet delivery quote,opted_in,112,24,Confirm street window
WA-105,Tee 50-Pack Navy,+6561234567,Wholesale inquiry for 2 packs Navy Tees,opted_in,260,24,Send hosted checkout URL
WA-106,Hoodie 25-Pack Grey,+6561234567,Quote request for 1 pack Grey Hoodies,opted_in,390,24,Ask lead time first
WA-107,Olive Focaccia Tray,+14155550194,Reserve 1 focaccia tray for brunch,opted_in,52,18,Local courier request
WA-108,Cinnamon Roll Tin,+14155550194,Pre-order 2 cinnamon roll tins,opted_in,38,24,No nuts please`;

export const ISSUE_CSV = `row_id,sku_or_label,e164_phone,prefill_text,consent_status,order_value,hours_window,note
WA-201,=CMD|calc,+14155550194,Hi formula test,opted_in,46,24,Formula risk cell
WA-202,Bad Phone Item,00123,Hello there,opted_in,52,24,Invalid E164 phone length
WA-203,,+442079460182,Missing label row,opted_in,64,24,Empty sku_or_label
WA-201,Duplicate Row ID,+14155550194,Duplicate ID check,opted_in,46,24,Repeated row_id
WA-205,Opted Out Contact,+14155550194,Promo message text,unsubscribed,88,24,Never message opted-out
WA-206,Long URL Message,+442079460182,${'A'.repeat(2050)},opted_in,95,24,Exceeds 2000-char URL limit
WA-207,Card Risk Row,+6561234567,Send payment link only,opted_in,190,24,buyer maya@example.com card 4242 4242 4242 4242`;
