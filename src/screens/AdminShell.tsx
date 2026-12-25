import { useEffect, useState } from 'react'
import { checkAdminSession } from '../lib/adminAuth'
import { AdminLogin } from './AdminLogin'
import { AdminPanel } from './AdminPanel'

type AdminView = 'login' | 'panel'

interface AdminShellProps {
  onBack: () => void
  onDataChanged: () => void
}

export function AdminShell({ onBack, onDataChanged }: AdminShellProps) {
  // 'checking' يمنع عرض أي محتوى قبل التحقق من الجلسة المحفوظة
  const [status, setStatus] = useState<'checking' | 'admin' | 'denied'>('checking')
  const [view, setView] = useState<AdminView>('login')

  useEffect(() => {
    let cancelled = false
    checkAdminSession().then((result) => {
      if (cancelled) return
      if (result.status === 'admin') {
        setStatus('admin')
        setView('panel')
      } else if (result.status === 'unauthorized') {
        setStatus('denied')
      } else {
        setStatus('admin')
        setView('login')
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (status === 'checking') {
    return (
      <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 pb-24 pt-20">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-800" />
        <p className="mt-4 text-sm font-semibold text-primary-600">جارٍ التحقق من الجلسة...</p>
      </div>
    )
  }

  if (status === 'denied') {
    return (
      <div className="mx-auto w-full max-w-sm px-4 pb-24 pt-10">
        <div role="alert" className="rounded-2xl bg-red-50 px-4 py-4 text-center">
          <p className="font-display text-base font-bold text-danger">غير مصرح لك بالدخول إلى لوحة الإدارة</p>
          <p className="mt-1 text-sm text-primary-600">تم إنهاء جلستك تلقائياً</p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 w-full rounded-xl border border-primary-200 bg-white py-3 font-display text-base font-bold text-primary-700 transition-colors hover:bg-primary-50"
        >
          العودة إلى الرئيسية
        </button>
      </div>
    )
  }

  if (view === 'panel') {
    return (
      <AdminPanel
        onSignOut={() => {
          setView('login')
          onBack()
        }}
        onDataChanged={onDataChanged}
      />
    )
  }

  return (
    <>
      <AdminLogin onSuccess={() => setView('panel')} />
      <button
        type="button"
        onClick={onBack}
        className="mx-auto mb-24 block w-full max-w-sm rounded-xl border border-primary-200 bg-white py-3 font-display text-base font-bold text-primary-700 transition-colors hover:bg-primary-50"
      >
        العودة إلى الرئيسية
      </button>
    </>
  )
}
