// Promo-chegirma narxi: server (to'lov summasi) va mijoz (ko'rsatiladigan narx) bir xil formuladan foydalanadi.
export const MIN_PAY_UZS = 1000;
/** Narxdan foiz chegirma: eng yaqin 100 so'mgacha yaxlitlanadi, eng kami 1000 so'm. pct 0 yoki noto'g'ri bo'lsa — asl narx. */
export function discountedPrice(amount: number, pct: number): number {
  if (!Number.isFinite(amount) || !(pct > 0) || pct >= 100) return amount;
  return Math.min(amount, Math.max(MIN_PAY_UZS, Math.round((amount * (100 - pct)) / 100 / 100) * 100));
}
