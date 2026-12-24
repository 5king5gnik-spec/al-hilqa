import { Converter } from '../components/Converter'
import { EmptyState } from '../components/EmptyState'
import { Logo } from '../components/Logo'
import { PriceCard } from '../components/PriceCard'
import { formatDateTime, initialRates } from '../lib/currency'

interface HomeScreenProps {
  lastUpdated: Date | null
}

export function HomeScreen({ lastUpdated }: HomeScreenProps) {
  const hasRates = initialRates.length > 0

  return (
    <div className="mx-auto w-full max-w-xl px-4 pb-24 pt-6">
      {/* الترويسة */}
      <header className="flex items-center gap-3">
        <Logo size={48} />
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary-900">حلقة</h1>
          <p className="text-sm font-medium text-primary-600">أسعار العملات اليومية</p>
        </div>
      </header>

      {/* آخر تحديث */}
      <div className="mt-5 flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-primary-100">
        <span className="flex h-2.5 w-2.5 shrink-0 rounded-full bg-success" />
        <p className="text-sm font-semibold text-primary-700">
          {lastUpdated
            ? `آخر تحديث: ${formatDateTime(lastUpdated.toISOString())}`
            : 'لم يتم تحديث الأسعار بعد'}
        </p>
      </div>

      {/* أسعار العملات */}
      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-primary-900">أسعار العملات</h2>
          <span className="text-xs font-medium text-primary-500">بالدينار الليبي</span>
        </div>
        {hasRates ? (
          <div className="grid gap-3">
            {initialRates.map((r) => (
              <PriceCard
                key={r.id}
                name={r.name}
                code={r.code}
                symbol={r.symbol}
                priceInLYD={r.priceInLYD}
                updatedAt={r.updatedAt ? formatDateTime(r.updatedAt) : null}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="لا توجد أسعار منشورة حالياً"
            description="سيتم عرض أسعار العملات هنا فور توفرها من الإدارة"
          />
        )}
      </section>

      {/* المحوّل */}
      <section className="mt-8">
        <Converter rates={initialRates} />
      </section>
    </div>
  )
}
