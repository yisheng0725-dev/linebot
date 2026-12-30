import { GREEN, box, button, card, ribbon, text } from './theme.js'

const OILS = [
  ['無鉛92', '92'],
  ['無鉛95', '95'],
  ['無鉛98', '98'],
  ['酒精汽油', '酒精汽油'],
  ['超柴', '柴油'],
]

const row = (label, value) =>
  box('horizontal', [text(label, { flex: 1 }), text(value, { wrap: true, flex: 4 })], {
    spacing: 'sm',
  })

export default (value) => {
  const oils = OILS.filter(([key]) => value[key] === '1').map(([, name]) => name)
  const services = [value.類別]
  if (value.刷卡自助 === '1') services.push('刷卡自助')
  if (value.洗車類別) services.push(`洗車（${value.洗車類別}）`)

  const contents = [text(value.站名, { size: '24px', align: 'center', wrap: true })]
  // 用位置查詢時才有距離
  if (value.distance !== undefined) contents.push(ribbon(`距離 ${value.distance.toFixed(2)} 公里`))

  contents.push(
    row('地址', `${value.縣市}${value.鄉鎮區}${value.地址}`),
    row('電話', value.電話),
    row('營業', value.營業時間),
    row('油品', oils.join('、')),
    row('服務', services.join('、')),
    button(
      '導航',
      {
        type: 'uri',
        uri: `https://www.google.com/maps/dir/?api=1&destination=${value.緯度},${value.經度}`,
      },
      { selected: true },
    ),
  )
  // 公開資料有些電話格式有誤，號碼合理才放撥號按鈕
  const tel = (value.電話 ?? '').replace(/\D/g, '')
  if (/^0\d{8,9}$/.test(tel)) {
    contents.push(button('撥打電話', { type: 'uri', uri: `tel:${tel}` }))
  }

  return card({ tag: '台灣中油', color: GREEN, size: 'mega' }, contents)
}
