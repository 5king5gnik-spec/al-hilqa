import { Logo } from '../components/Logo'

interface InfoSectionProps {
  onAdminClick: () => void
}

export function InfoSection({ onAdminClick }: InfoSectionProps) {
  return (
    <div className="mx-auto w-full max-w-xl px-4 pb-24 pt-6">
      <div className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-sm ring-1 ring-primary-100">
        <Logo size={64} />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-primary-900">حلقة</h1>
        <p className="mt-1 text-sm font-medium text-primary-600">أسعار العملات اليومية</p>

        <div className="mt-6 w-full border-t border-dashed border-primary-100 pt-5 text-center">
          <p className="text-sm text-primary-600">
            تطبيق عربي لعرض أسعار العملات بالدينار الليبي، مع محوّل عملات سريع وسهل
            الاستخدام يعمل على هواتفك مباشرة.
          </p>
          <p className="mt-3 text-xs text-primary-500">
            تُحدَّث الأسعار دورياً من فريق الإدارة لضمان دقة المعلومات.
          </p>
        </div>

        <div className="mt-6 w-full border-t border-dashed border-primary-100 pt-5 text-center">
          <p className="text-xs text-primary-500">الإصدار 1.0</p>
        </div>
      </div>

      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={onAdminClick}
          className="text-sm font-semibold text-primary-600 underline decoration-primary-200 underline-offset-4 transition-colors hover:text-primary-800"
        >
          دخول المدير
        </button>
      </div>
    </div>
  )
}
