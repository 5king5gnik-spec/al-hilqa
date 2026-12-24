export interface CurrencyRate {
  id: string
  /** اسم العملة بالعربية */
  name: string
  /** رمز العملة (USD, EUR...) */
  code: string
  /** رمز العرض مثل $ أو € */
  symbol: string
  /** السعر بالدينار الليبي */
  priceInLYD: number | null
  /** تاريخ آخر تحديث */
  updatedAt: string | null
}
