import axios from 'axios'
import { XMLParser } from 'fast-xml-parser'
import { taipeiDate } from './date.js'

// 台灣中油公開資料
// 油價 https://vipmbr.cpc.com.tw/CPCSTN/ListPriceWebService.asmx
// 加油站 https://data.gov.tw/dataset/6065
const BASE_URL = 'https://vipmbr.cpc.com.tw/CPCSTN'
const HISTORY_URL = `${BASE_URL}/ListPriceWebService.asmx/getCPCMainProdListPrice_Historical`
const STATION_URL = `${BASE_URL}/STNWebService.asmx/getStationInfo_XML`

// 中油歷史牌價的產品代號
const PRODUCTS = [
  { id: 1, name: '92 無鉛' },
  { id: 2, name: '95 無鉛' },
  { id: 3, name: '98 無鉛' },
  { id: 4, name: '超級柴油' },
]

// 資料不常變動，加油站資料又超過 1MB，所以暫存一小時
const CACHE_TIME = 60 * 60 * 1000
const DAY = 24 * 60 * 60 * 1000
const cache = new Map()

const parser = new XMLParser({
  // 不自動轉數字，避免站代號、日期等欄位被改掉
  parseTagValue: false,
  // 只有一筆資料時也固定是陣列
  isArray: (tagName) => tagName === 'Table' || tagName === 'tbTable',
})

const fetchTable = async (url, getTable) => {
  const cached = cache.get(url)
  if (cached && Date.now() - cached.time < CACHE_TIME) return cached.table

  const { data } = await axios.get(url, { timeout: 10000 })
  const table = getTable(parser.parse(data))
  if (!table) throw new Error(`中油資料格式錯誤：${url}`)

  cache.set(url, { time: Date.now(), table })
  return table
}

/**
 * 從歷史牌價找出本週和上週的油價
 * @param {{ date: string, price: number }[]} history 歷史牌價，不需先排序
 * @param {number} now 現在的時間
 */
export const compareWeeks = (history, now = Date.now()) => {
  const sorted = history.toSorted((a, b) => a.date.localeCompare(b.date))
  // 某一天適用的牌價，是當天或之前最後一次公告的，已公告但未生效的不算
  const priceOn = (time) => sorted.findLast((value) => value.date <= taipeiDate(time))
  const current = priceOn(now)
  const previous = priceOn(now - 7 * DAY)
  if (!current || !previous) throw new Error('中油歷史牌價資料不足')

  // 避免小數誤差，例如 32.7 - 32.4 = 0.30000000000000426
  const diff = Math.round((current.price - previous.price) * 10) / 10
  return { current, previous, diff }
}

/** 取得各油品本週和上週的油價（元/公升） */
export const getWeeklyPrices = async () => {
  return Promise.all(
    PRODUCTS.map(async ({ id, name }) => {
      const table = await fetchTable(
        `${HISTORY_URL}?prodid=${id}`,
        (xml) => xml.DataSet?.['diffgr:diffgram']?.NewDataSet?.tbTable,
      )
      const history = table.map((value) => ({
        date: value.牌價生效時間.slice(0, 10),
        price: Number(value.參考牌價),
      }))
      return { name, ...compareWeeks(history) }
    }),
  )
}

/** 取得營業中的加油站，不含漁船站 */
export const getStations = async () => {
  const table = await fetchTable(STATION_URL, (xml) => xml.Dataset?.Table)
  return table.filter((value) => value.營業中 === '1' && value.類別 !== '漁船站')
}
