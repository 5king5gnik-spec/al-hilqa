import { supabase } from './supabase'

export interface AdminPriceUnit {
  id: string
  name: string
  price: number
  is_active: boolean
  sort_order: number | null
  created_at: string
  updated_at: string
}

const UNIT_COLUMNS = 'id, name, price, is_active, sort_order, created_at, updated_at'

const NO_ROW_MESSAGE = 'لم يُرجع الحفظ أي بيانات — تحقق من الصلاحيات وحاول مرة أخرى'

function requireRow<T>(data: T[] | null): T {
  if (!data || data.length === 0) throw new Error(NO_ROW_MESSAGE)
  return data[0]
}

export async function listUnits(): Promise<AdminPriceUnit[]> {
  const { data, error } = await supabase
    .from('price_units')
    .select(UNIT_COLUMNS)
    .order('sort_order', { ascending: true, nullsFirst: false })
    .order('id', { ascending: true })

  if (error) throw error
  return data ?? []
}

export async function addUnit(input: {
  name: string
  price: number
  sortOrder: number | null
}): Promise<AdminPriceUnit> {
  const { data, error } = await supabase
    .from('price_units')
    .insert({
      name: input.name,
      price: input.price,
      is_active: true,
      ...(input.sortOrder !== null ? { sort_order: input.sortOrder } : {}),
    })
    .select(UNIT_COLUMNS)

  if (error) throw error
  return requireRow(data)
}

export async function updateUnit(
  id: string,
  changes: Partial<Pick<AdminPriceUnit, 'name' | 'price' | 'sort_order' | 'is_active'>>,
): Promise<AdminPriceUnit> {
  const { data, error } = await supabase
    .from('price_units')
    .update(changes)
    .eq('id', id)
    .select(UNIT_COLUMNS)

  if (error) throw error
  return requireRow(data)
}
