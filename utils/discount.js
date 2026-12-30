import { daysBetween, weekday } from './date.js'

// 沒有標示期限的優惠，查證超過這個天數就不再顯示
const MAX_AGE_DAYS = 30

const isActive = (offer, date) => {
  if (offer.from && date < offer.from) return false
  if (offer.days && !offer.days.includes(weekday(date))) return false
  if (offer.until) return date <= offer.until
  return daysBetween(offer.checked, date) <= MAX_AGE_DAYS
}

/** 計算一筆優惠可以省多少錢 */
export const getSaving = (offer, liters) => {
  // 用符合的最高級距計算全部公升數
  const tier = offer.tiers.findLast((value) => liters >= value.min)
  if (!tier) return 0
  const bonus = offer.bonus && liters >= offer.bonus.min ? offer.bonus.amount : 0
  return Math.round((liters * tier.perLiter + bonus) * 10) / 10
}

/** 找出當天有效的優惠，省最多的排前面 */
export const compareOffers = (offers, { vehicle, liters, date }) =>
  offers
    .filter((offer) => isActive(offer, date))
    .filter((offer) => vehicle !== '機車' || offer.motorcycle !== false)
    .map((offer) => ({ ...offer, saving: getSaving(offer, liters) }))
    .filter((offer) => offer.saving > 0)
    .sort((a, b) => b.saving - a.saving)
