import type { CurrencyRate } from '../types'
import { supabase } from './supabase'

export interface PriceUnit {
  id: string
  name: string
  price: number
  is_active: boolean
  sort_order: number | null
  created_at: string
  updated_at: string
}

export interface PriceHistory {
  id: string
  price_unit_id: string
  price: number
  recorded_at: string
}

function toRate(unit: PriceUnit, latestHistory: PriceHistory | undefined): CurrencyRate {
  // A unit row and its history row should agree, but if the unit's own price is
  // missing/stale the newest history entry wins; without any history, fall back
  // to the unit's own price. `code` is a display prefix, not an identifier.
  const hasHistory = latestHistory !== undefined
  return {
    id: String(unit.id),
    name: unit.name,
    code: unit.name.slice(0, 3),
    symbol: unit.name,
    priceInLYD: hasHistory ? latestHistory.price : unit.price,
    updatedAt: hasHistory ? latestHistory.recorded_at : unit.updated_at,
  }
}

export async function fetchRates(): Promise<{ rates: CurrencyRate[]; lastUpdated: string | null }> {
  const { data: units, error: unitsError } = await supabase
    .from('price_units')
    .select('id, name, price, is_active, sort_order, created_at, updated_at')
    .eq('is_active', true)
    .order('sort_order', { ascending: true, nullsFirst: false })
    .order('id', { ascending: true })

  if (unitsError) throw unitsError
  if (!units || units.length === 0) return { rates: [], lastUpdated: null }

  const unitIds = units.map((u) => u.id)
  const { data: history, error: historyError } = await supabase
    .from('price_history')
    .select('id, price_unit_id, price, recorded_at')
    .in('price_unit_id', unitIds)
    .order('recorded_at', { ascending: false })
    .limit(1000)

  if (historyError) throw historyError

  const latestByUnit = new Map<string, PriceHistory>()
  for (const row of history ?? []) {
    if (!latestByUnit.has(row.price_unit_id)) {
      latestByUnit.set(row.price_unit_id, row)
    }
  }

  const rates = units.map((u) => toRate(u, latestByUnit.get(u.id)))
  // The newest recorded_at actually shown on a card (falls back to unit updated_at)
  const lastUpdated = rates.reduce<string | null>(
    (max, r) => (r.updatedAt && (!max || r.updatedAt > max) ? r.updatedAt : max),
    null,
  )

  return { rates, lastUpdated }
}
