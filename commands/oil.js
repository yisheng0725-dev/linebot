import { getWeeklyPrices } from '../utils/cpc.js'
import { mainQuickReply } from '../utils/quickReply.js'
import templateOil, { getAdvice } from '../templates/oil.js'

export default async (event) => {
  try {
    const prices = await getWeeklyPrices()
    const result = await event.reply({
      type: 'flex',
      altText: getAdvice(prices),
      contents: templateOil(prices),
      quickReply: mainQuickReply,
    })
    if (result.message) console.error(JSON.stringify(result))
  } catch (error) {
    console.error(error)
    await event
      .reply({ type: 'text', text: '油價查詢失敗，請稍後再試', quickReply: mainQuickReply })
      .catch(console.error)
  }
}
