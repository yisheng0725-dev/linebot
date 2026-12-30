const DAY = 24 * 60 * 60 * 1000

/** 台灣日期 YYYY-MM-DD，可以直接用字串比較 */
export const taipeiDate = (time = Date.now()) =>
  // sv-SE 的日期格式剛好是 YYYY-MM-DD
  new Date(time).toLocaleDateString('sv-SE', { timeZone: 'Asia/Taipei' })

/** YYYY-MM-DD 是星期幾，0 是星期日 */
export const weekday = (date) => new Date(`${date}T00:00:00Z`).getUTCDay()

/** 兩個 YYYY-MM-DD 相差幾天 */
export const daysBetween = (from, to) => (Date.parse(to) - Date.parse(from)) / DAY
