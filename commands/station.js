import { getStations } from '../utils/cpc.js'
import { distance } from '../utils/distance.js'
import { mainQuickReply, searchQuickReply } from '../utils/quickReply.js'
import templateStation from '../templates/station.js'

const MAX_RESULTS = 5

const replyStations = async (event, stations, altText) => {
  const result = await event.reply({
    type: 'flex',
    altText,
    contents: { type: 'carousel', contents: stations.map(templateStation) },
    quickReply: mainQuickReply,
  })
  if (result.message) console.error(JSON.stringify(result))
}

const replyError = async (event, error) => {
  console.error(error)
  await event
    .reply({ type: 'text', text: '加油站查詢失敗，請稍後再試', quickReply: mainQuickReply })
    .catch(console.error)
}

/** 傳送位置，找最近的加油站 */
export const nearby = async (event) => {
  try {
    const { latitude, longitude } = event.message
    const stations = (await getStations())
      // 複製一份再加距離，避免改到暫存的資料
      .map((value) => ({
        ...value,
        distance: distance(Number(value.緯度), Number(value.經度), latitude, longitude, 'K'),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, MAX_RESULTS)

    await replyStations(event, stations, '附近的加油站')
  } catch (error) {
    await replyError(event, error)
  }
}

/** 用關鍵字找加油站，例如：查加油站 板橋 */
export const search = async (event) => {
  try {
    // 公開資料的縣市用「台」，使用者可能輸入「臺」
    const normalize = (text) => text.replaceAll('臺', '台')
    const keywords = normalize(event.message.text)
      .replace(/^查?加油站/, '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)

    if (keywords.length === 0) {
      await event.reply({
        type: 'text',
        text: '請傳送位置找附近的加油站，或輸入「查加油站 板橋」用地區、路名或站名查詢',
        quickReply: searchQuickReply,
      })
      return
    }

    const stations = (await getStations()).filter((value) => {
      const text = normalize(`${value.縣市}${value.鄉鎮區}${value.地址} ${value.站名}`)
      return keywords.every((keyword) => text.includes(keyword))
    })

    if (stations.length === 0) {
      await event.reply({
        type: 'text',
        text: '找不到符合的加油站，換個地區或路名試試',
        quickReply: searchQuickReply,
      })
      return
    }

    await replyStations(
      event,
      stations.slice(0, MAX_RESULTS),
      `找到 ${stations.length} 間加油站，顯示前 ${Math.min(stations.length, MAX_RESULTS)} 間`,
    )
  } catch (error) {
    await replyError(event, error)
  }
}
