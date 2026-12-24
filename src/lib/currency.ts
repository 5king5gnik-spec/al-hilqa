import type { CurrencyRate } from '../types'

/** بيانات مؤقتة في الذاكرة فقط — سيتم ربطها بمصدر البيانات لاحقاً */
export const initialRates: CurrencyRate[] = []

export const LYD_CURRENCY = {
  code: 'LYD',
  name: 'دينار ليبي',
  symbol: 'د.ل',
} as const

export function formatPrice(value: number | null): string {
  if (value === null) return '—'
  return new Intl.NumberFormat('ar-LY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatDateTime(iso: string | null): string {
  if (!iso) return ''
  return new Intl.DateTimeFormat('ar-LY', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(iso))
}
