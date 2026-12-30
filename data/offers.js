// 自助加汽油的現折優惠，沒有公開 API，需要人工更新
//
// brand       加油站
// method      需要的卡片、會員或條件
// days        適用的星期，0 是星期日，不寫代表每天
// from/until  起訖日期（含當天），官方沒有標示期限就寫 null
// checked     查證日期，沒有期限的優惠查證超過 30 天會自動隱藏
// motorcycle  機車是否適用：true 適用、false 不適用、null 官方沒有寫
// tiers       每公升折多少元，依公升數級距由小到大
// bonus       滿額再折，沒有就不寫
// source      資料來源
export default [
  {
    brand: '全國加油站',
    method: '聯邦聯名卡＋App 券，週三',
    days: [3],
    from: '2026-07-01',
    until: '2026-12-31',
    checked: '2026-12-30',
    motorcycle: null,
    tiers: [{ min: 1, perLiter: 1.8 }],
    bonus: { min: 25, amount: 15 },
    source: 'https://www.npcgas.com.tw/NewsDetail/a830bcf4b9a1c401',
  },
  {
    brand: '山隆',
    method: '全支付',
    from: '2026-11-01',
    until: '2026-12-31',
    checked: '2026-12-30',
    motorcycle: null,
    tiers: [{ min: 0, perLiter: 2 }],
    source: 'https://www.slc.com.tw/news/article/dEAZi84PhcXJ6jJf?category=202zU52UT6Hi0rJ7',
  },
  {
    // 官網只寫「指定活動日」，沒有列出是哪幾天
    brand: '全國加油站',
    method: '彰化銀行信用卡，限活動日',
    from: '2026-11-01',
    until: '2026-12-31',
    checked: '2026-12-30',
    motorcycle: null,
    tiers: [{ min: 1, perLiter: 1.3 }],
    source: 'https://www.npcgas.com.tw/NewsDetail/3d7ffba05ebbfda1',
  },
  {
    brand: '統一速邁樂',
    method: 'Smile App 會員',
    from: '2026-10-01',
    until: '2026-12-31',
    checked: '2026-12-30',
    motorcycle: null,
    tiers: [
      { min: 1, perLiter: 1.2 },
      { min: 35, perLiter: 2.4 },
    ],
    source: 'https://www.mech-smile.com.tw/activity/view/47/8ecf2beb-4d67-4df4-8029-b9835960a790',
  },
  {
    // 來源是新聞整理，還沒有用官網確認；期限依 CUBE 卡「台塑家」方案
    brand: '台亞',
    method: 'CUBE 卡，平日',
    days: [1, 2, 3, 4, 5],
    from: '2026-06-01',
    until: '2026-12-31',
    checked: '2026-12-30',
    motorcycle: null,
    tiers: [{ min: 0, perLiter: 1.2 }],
    source: 'https://n.yam.com/Article/20261221965541',
  },
  {
    // 來源是新聞整理，還沒有用官網確認
    brand: '台灣中油',
    method: '會員捷利卡',
    until: null,
    checked: '2026-12-30',
    motorcycle: null,
    tiers: [{ min: 0, perLiter: 0.8 }],
    source: 'https://n.yam.com/Article/20261221965541',
  },
]
