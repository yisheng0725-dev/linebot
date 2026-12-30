import 'dotenv/config'
import linebot from 'linebot'
import commandDiscount from './commands/discount.js'
import commandMenu from './commands/menu.js'
import commandOil from './commands/oil.js'
import * as commandStation from './commands/station.js'
import commandWda from './commands/wda.js'

const bot = linebot({
  channelId: process.env.CHANNEL_ID,
  channelSecret: process.env.CHANNEL_SECRET,
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
})

bot.on('message', (event) => {
  if (event.message.type === 'text') {
    if (event.message.text === 'wda') {
      commandWda(event)
    } else if (/^(油價|今日要加油嗎[?？]?)$/.test(event.message.text.trim())) {
      commandOil(event)
    } else if (event.message.text.trim().startsWith('優惠比價')) {
      commandDiscount(event)
    } else if (/^查?加油站/.test(event.message.text)) {
      commandStation.search(event)
    } else if (event.source.type === 'user') {
      // 看不懂的文字就顯示選單，群組內不回應以免洗版
      commandMenu(event)
    }
  } else if (event.message.type === 'location') {
    commandStation.nearby(event)
  }
})

// 加好友時顯示選單
bot.on('follow', commandMenu)

bot.listen('/', process.env.PORT || 3000, () => {
  console.log('機器人啟動')
})
