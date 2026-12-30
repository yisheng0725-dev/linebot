import offers from '../data/offers.js'
import templateDiscount from '../templates/discount.js'
import { taipeiDate } from '../utils/date.js'
import { compareOffers } from '../utils/discount.js'
import { mainQuickReply } from '../utils/quickReply.js'

const DEFAULT_LITERS = { 機車: 5, 汽車: 30 }
const MAX_LITERS = 100

/** 讀出車種和公升數，例如：優惠比價 汽車 30 公升 */
export const parseQuery = (message) => {
  const number = Number(message.match(/\d+(\.\d+)?/)?.[0])
  const valid = number > 0 && number <= MAX_LITERS
  // 沒有寫車種時，10 公升以下當作機車
  const vehicle = message.match(/機車|汽車/)?.[0] ?? (valid && number > 10 ? '汽車' : '機車')
  return { vehicle, liters: valid ? number : DEFAULT_LITERS[vehicle] }
}

export default async (event) => {
  try {
    const query = { ...parseQuery(event.message.text), date: taipeiDate() }
    const results = compareOffers(offers, query)

    if (results.length === 0) {
      await event.reply({
        type: 'text',
        text: '目前沒有查證過的有效優惠，資料更新後再來看看',
        quickReply: mainQuickReply,
      })
      return
    }

    const result = await event.reply({
      type: 'flex',
      altText: `${query.vehicle}加 ${query.liters} 公升，最多省 ${results[0].saving} 元`,
      contents: templateDiscount(results, query),
      quickReply: mainQuickReply,
    })
    if (result.message) console.error(JSON.stringify(result))
  } catch (error) {
    console.error(error)
    await event
      .reply({ type: 'text', text: '優惠查詢失敗，請稍後再試', quickReply: mainQuickReply })
      .catch(console.error)
  }
}
