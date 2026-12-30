import { weekday } from '../utils/date.js'
import {
  BLACK,
  BLUE,
  GREEN,
  ORANGE,
  PINK,
  WHITE,
  YELLOW,
  box,
  button,
  card,
  frame,
  ribbon,
  text,
} from './theme.js'

const MAX_RESULTS = 6
const RANK_COLORS = [ORANGE, BLUE, PINK, GREEN, YELLOW, WHITE]
const LITERS = { 機車: [3, 5, 7], 汽車: [20, 30, 40] }

// 2026-12-30 轉成 12/30
const shortDate = (date) => date.slice(5).replace('-', '/')

const row = (offer, index) => {
  const notes = [offer.method, offer.until ? `到 ${shortDate(offer.until)}` : '期限未標示']

  const contents = box(
    'horizontal',
    [
      frame([text(String(index + 1), { size: '14px', align: 'center' })], RANK_COLORS[index], {
        flex: 0,
        width: '28px',
        height: '28px',
        cornerRadius: '14px',
        justifyContent: 'center',
      }),
      box('vertical', [text(offer.brand), text(notes.join('｜'), { size: '12px', wrap: true })]),
      text(`省 ${offer.saving} 元`, { size: index === 0 ? '20px' : '16px', flex: 0 }),
    ],
    { alignItems: 'center', spacing: 'md' },
  )
  // 最省的一筆用黃底標示
  return index === 0 ? frame([contents], YELLOW, { paddingAll: '8px' }) : contents
}

const literButtons = (type, { vehicle, liters }) =>
  box(
    'horizontal',
    [
      text(type, { size: '17px', flex: 0, gravity: 'center' }),
      ...LITERS[type].map((value) =>
        button(
          `${value} 公升`,
          { type: 'message', text: `優惠比價 ${type} ${value} 公升` },
          { selected: type === vehicle && value === liters, flex: 1 },
        ),
      ),
    ],
    { spacing: 'sm', alignItems: 'center' },
  )

export default (results, query) => {
  const { vehicle, liters, date } = query
  const rows = results
    .slice(0, MAX_RESULTS)
    .flatMap((offer, index) => [
      ...(index > 1 ? [{ type: 'separator', color: BLACK }] : []),
      row(offer, index),
    ])

  // 官方沒有寫機車是否適用時，提醒使用者先確認
  const unsure = vehicle === '機車' && results.some((offer) => offer.motorcycle !== true)
  const notice = unsure ? '機車是否適用，加油前請先向站點確認' : '依公告折扣估算，實際以現場為準'

  return card(
    {
      tag: `${shortDate(date)}（${'日一二三四五六'[weekday(date)]}）自助汽油`,
      color: BLUE,
      size: 'giga',
    },
    [
      text(`${vehicle}加 ${liters} 公升`, { size: '26px', align: 'center' }),
      ribbon(`最多省 ${results[0].saving} 元`),
      ...rows,
      literButtons('機車', query),
      literButtons('汽車', query),
      text(notice, { size: '12px', align: 'center', wrap: true }),
    ],
  )
}
