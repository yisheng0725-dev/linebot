import { BLUE, GREEN, ORANGE, PINK, box, card, frame, ribbon, text } from './theme.js'

/** 依漲跌給一句建議 */
export const getAdvice = (prices) => {
  const up = prices.some((value) => value.diff > 0)
  const down = prices.some((value) => value.diff < 0)
  if (up && down) return '有漲有跌，請看差額'
  if (up) return '比上週貴，可以少加一點'
  if (down) return '比上週便宜，可以加油'
  return '油價沒變，照需要加'
}

const TILE_COLORS = ['#FFF3B0', '#D6E8FF', '#FDDCE8', '#D8F3E5']

// 2026-12-28 轉成 12/28
const shortDate = (date) => date.slice(5).replace('-', '/')

const diffText = (diff) => {
  if (diff === 0) return '持平'
  return `${diff > 0 ? '▲ 漲' : '▼ 降'} ${Math.abs(diff).toFixed(1)}`
}

// 持平用淺色，漲價橘色，降價綠色
const tile = ({ name, current, diff }, index) => {
  const color = diff === 0 ? TILE_COLORS[index % TILE_COLORS.length] : diff > 0 ? ORANGE : GREEN
  return frame(
    [
      text(name, { align: 'center' }),
      text(current.price.toFixed(1), { size: '28px', align: 'center' }),
      text(diffText(diff), { size: '14px', align: 'center' }),
    ],
    color,
    { flex: 1, paddingAll: '8px' },
  )
}

export default (prices) => {
  const { current, previous } = prices[0]
  const tiles = prices.map(tile)

  return card(
    {
      tag: `本週 ${shortDate(current.date)} 起`,
      color: prices.some((value) => value.diff !== 0) ? BLUE : PINK,
      size: 'mega',
    },
    [
      text('今日要加油嗎?', { size: '26px', align: 'center' }),
      ribbon(getAdvice(prices)),
      box('horizontal', tiles.slice(0, 2), { spacing: 'md' }),
      box('horizontal', tiles.slice(2), { spacing: 'md' }),
      text(`與上週 ${shortDate(previous.date)} 起的中油牌價相比，元/公升`, {
        size: '12px',
        align: 'center',
        wrap: true,
      }),
    ],
  )
}
