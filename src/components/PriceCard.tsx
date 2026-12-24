interface PriceCardProps {
  name: string
  code: string
  symbol: string
  priceInLYD: number | null
  updatedAt: string | null
}

export function PriceCard({ name, code, symbol, priceInLYD, updatedAt }: PriceCardProps) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-primary-100 transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-800 font-display text-sm font-bold text-white">
            {code.slice(0, 3)}
          </span>
          <div>
            <p className="font-display text-base font-bold text-primary-900">{name}</p>
            <p className="text-sm text-primary-600">{symbol}</p>
          </div>
        </div>
        <div className="text-left" dir="ltr">
          <p className="nums font-display text-xl font-extrabold text-primary-800">
            {priceInLYD === null ? '—' : priceInLYD.toFixed(2)}
          </p>
          <p className="text-xs font-medium text-primary-500">د.ل</p>
        </div>
      </div>
      <div className="mt-3 border-t border-dashed border-primary-100 pt-2">
        <p className="text-xs text-primary-500">
          {updatedAt ? `آخر تحديث: ${updatedAt}` : 'لم يتم التحديث بعد'}
        </p>
      </div>
    </div>
  )
}
