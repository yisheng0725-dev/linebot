import { mainQuickReply } from '../utils/quickReply.js'

export default async (event) => {
  try {
    const result = await event.reply({
      type: 'text',
      text: '你好！我可以查中油油價、加油優惠和加油站，請點下方按鈕，或輸入「油價」、「優惠比價」、「查加油站 板橋」',
      quickReply: mainQuickReply,
    })
    if (result.message) console.error(JSON.stringify(result))
  } catch (error) {
    console.error(error)
  }
}
