import { useMemo, useState } from 'react'
import type { CurrencyRate } from '../types'

interface ConverterProps {
  rates: CurrencyRate[]
}

type Direction = 'from' | 'to'

export function Converter({ rates }: ConverterProps) {
  const available = rates.filter((r) => r.priceInLYD !== null)
  const [amount, setAmount] = useState('')
  const [direction, setDirection] = useState<Direction>('from')
  const [selectedCode, setSelectedCode] = useState('')

  const effectiveCode =
    selectedCode || (direction === 'from' ? (available[0]?.code ?? '') : 'LYD')

  const selected = available.find((r) => r.code === effectiveCode) ?? null

  const result = useMemo(() => {
    const value = Number(amount)
    if (!amount || !Number.isFinite(value) || value <= 0) return null
    const price = selected?.priceInLYD
    if (direction === 'from') {
      if (price === null || price === undefined) return null
      return { text: (value * price).toFixed(2), unit: 'دينار ليبي' }
    }
    if (!selected) return null
    const price2 = selected.priceInLYD
    if (price2 === null || price2 === undefined || price2 === 0) return null
    return { text: (value / price2).toFixed(2), unit: selected.name }
  }, [amount, direction, selected])

  const options =
    direction === 'from'
      ? available.map((r) => ({ value: r.code, label: r.name }))
      : available.map((r) => ({ value: r.code, label: r.name }))

  return (
    <section className="rounded-2xl bg-primary-800 p-5 text-white shadow-md">
      <h2 className="font-display text-lg font-bold">محوّل العملات</h2>
      <p className="mt-1 text-sm text-primary-200">
        {direction === 'from'
          ? 'أدخل مبلغاً بعملة أجنبية لمعرفة قيمته بالدينار الليبي'
          : 'أدخل مبلغاً بالدينار الليبي لمعرفة قيمته بالعملة الأجنبية'}
      </p>

      {/* اتجاه التحويل */}
      <div className="mt-4 flex rounded-xl bg-primary-900/60 p-1 text-sm font-semibold">
        <button
          type="button"
          onClick={() => {
            setDirection('from')
            setSelectedCode('')
          }}
          className={`flex-1 rounded-lg px-3 py-2 transition-colors ${
            direction === 'from' ? 'bg-accent-400 text-primary-900' : 'text-primary-200'
          }`}
        >
          عملة أجنبية ← دينار
        </button>
        <button
          type="button"
          onClick={() => {
            setDirection('to')
            setSelectedCode('')
          }}
          className={`flex-1 rounded-lg px-3 py-2 transition-colors ${
            direction === 'to' ? 'bg-accent-400 text-primary-900' : 'text-primary-200'
          }`}
        >
          دينار ← عملة أجنبية
        </button>
      </div>

      {/* المبلغ */}
      <label className="mt-4 block text-sm font-semibold text-primary-100" htmlFor="amount">
        المبلغ
      </label>
      <input
        id="amount"
        type="number"
        inputMode="decimal"
        min="0"
        step="any"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0.00"
        className="nums mt-1.5 w-full rounded-xl border border-primary-600 bg-primary-900/60 px-4 py-3 text-lg font-bold text-white placeholder-primary-400 outline-none transition-colors focus:border-accent-400"
      />

      {/* اختيار العملة */}
      {available.length > 0 ? (
        <>
          <label className="mt-4 block text-sm font-semibold text-primary-100" htmlFor="currency">
            {direction === 'from' ? 'العملة الأجنبية' : 'العملة المقابل لها'}
          </label>
          <select
            id="currency"
            value={effectiveCode}
            onChange={(e) => setSelectedCode(e.target.value)}
            className="mt-1.5 w-full appearance-none rounded-xl border border-primary-600 bg-primary-900/60 px-4 py-3 text-base font-semibold text-white outline-none transition-colors focus:border-accent-400"
          >
            {options.map((o) => (
              <option key={o.value} value={o.value} className="text-primary-900">
                {o.label}
              </option>
            ))}
          </select>
        </>
      ) : (
        <p className="mt-4 rounded-xl bg-primary-900/60 px-4 py-3 text-sm text-primary-200">
          لا توجد عملات متاحة للتحويل حالياً
        </p>
      )}

      {/* النتيجة */}
      <div className="mt-5 rounded-xl bg-primary-900/60 p-4 text-center">
        <p className="text-sm text-primary-200">النتيجة</p>
        {result ? (
          <p className="nums mt-1 font-display text-3xl font-extrabold text-accent-300">
            {result.text}
            <span className="mr-2 text-base font-bold text-primary-100">{result.unit}</span>
          </p>
        ) : (
          <p className="mt-1 font-display text-xl font-bold text-primary-300">
            {available.length === 0 ? '—' : 'أدخل مبلغاً صالحاً'}
          </p>
        )}
      </div>
    </section>
  )
}
