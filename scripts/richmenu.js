// 建立圖文選單並設為所有好友的預設選單，執行：npm run richmenu
// 執行後會直接上線。LINE 不能更換選單的圖片，所以每次都建立新的，再刪除舊的
import 'dotenv/config'
import axios from 'axios'
import fs from 'node:fs/promises'

const MENU_NAME = 'linebot-main-menu'
const MENU_URL = 'https://api.line.me/v2/bot/richmenu'
const headers = { Authorization: `Bearer ${process.env.CHANNEL_ACCESS_TOKEN}` }

const bounds = (column, row) => ({ x: column * 1250, y: row * 843, width: 1250, height: 843 })

const menu = {
  size: { width: 2500, height: 1686 },
  selected: true,
  name: MENU_NAME,
  chatBarText: '加油選單',
  areas: [
    {
      bounds: bounds(0, 0),
      action: { type: 'message', label: '今日要加油嗎?', text: '今日要加油嗎?' },
    },
    {
      bounds: bounds(1, 0),
      action: { type: 'message', label: '優惠比價', text: '優惠比價' },
    },
    {
      // 圖文選單不支援 location 動作，改用 LINE 的網址開啟位置畫面
      bounds: bounds(0, 1),
      action: { type: 'uri', label: '附近加油站', uri: 'https://line.me/R/nv/location/' },
    },
    {
      bounds: bounds(1, 1),
      action: {
        type: 'postback',
        label: '地區查詢',
        data: 'search',
        inputOption: 'openKeyboard',
        fillInText: '查加油站 ',
      },
    },
  ],
}

try {
  const image = await fs.readFile(new URL('../richmenu/menu.png', import.meta.url))
  const { data: old } = await axios.get(`${MENU_URL}/list`, { headers })
  const { data: created } = await axios.post(MENU_URL, menu, { headers })

  try {
    await axios.post(
      `https://api-data.line.me/v2/bot/richmenu/${created.richMenuId}/content`,
      image,
      { headers: { ...headers, 'Content-Type': 'image/png' } },
    )
    await axios.post(`https://api.line.me/v2/bot/user/all/richmenu/${created.richMenuId}`, null, {
      headers,
    })
  } catch (error) {
    // 沒有完成就刪掉新選單，原本的選單不受影響
    await axios.delete(`${MENU_URL}/${created.richMenuId}`, { headers })
    throw error
  }

  // 只刪除這支程式以前建立的選單
  for (const value of old.richmenus.filter((value) => value.name === MENU_NAME)) {
    await axios.delete(`${MENU_URL}/${value.richMenuId}`, { headers })
  }
  console.log('圖文選單已上線', created.richMenuId)
} catch (error) {
  // 不直接印出 error，裡面會有 token
  console.error('圖文選單設定失敗', error.response?.data ?? error.message)
  process.exitCode = 1
}
