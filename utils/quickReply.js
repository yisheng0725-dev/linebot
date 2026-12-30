// 快速輸入按鈕，新增或調整按鈕改這裡就好
// LINE 限制最多 13 個，label 最多 20 個字

const messageItem = (label, text) => ({
  type: 'action',
  action: { type: 'message', label, text },
})

const priceItem = messageItem('⛽ 今日要加油嗎?', '今日要加油嗎?')

const discountItem = messageItem('💰 優惠比價', '優惠比價')

// 開啟地圖讓使用者傳送位置
const locationItem = { type: 'action', action: { type: 'location', label: '📍 附近加油站' } }

// 開啟鍵盤並先填好「查加油站 」，使用者只要接著打地區
const searchItem = {
  type: 'action',
  action: {
    type: 'postback',
    label: '🔍 輸入地區查詢',
    data: 'search',
    inputOption: 'openKeyboard',
    fillInText: '查加油站 ',
  },
}

const CITIES = ['台北市', '新北市', '桃園市', '台中市', '台南市', '高雄市']

/** 主選單按鈕 */
export const mainQuickReply = { items: [priceItem, discountItem, locationItem, searchItem] }

/** 主選單加上縣市按鈕 */
export const searchQuickReply = {
  items: [
    locationItem,
    searchItem,
    ...CITIES.map((city) => messageItem(city, `查加油站 ${city}`)),
    priceItem,
  ],
}
