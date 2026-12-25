import { useState } from 'react'
import { Logo } from '../components/Logo'
import { signInAdmin } from '../lib/adminAuth'

interface AdminLoginProps {
  onSuccess: () => void
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور')
      return
    }
    setSubmitting(true)
    setError(null)
    try {
      const result = await signInAdmin(email.trim(), password)
      if (result.ok) {
        onSuccess()
      } else {
        setError(result.message)
      }
    } catch {
      setError('حدث خطأ غير متوقع، حاول مرة أخرى')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-sm px-4 pb-24 pt-10">
      <div className="flex flex-col items-center">
        <Logo size={56} />
        <h1 className="mt-3 font-display text-2xl font-extrabold text-primary-900">دخول المدير</h1>
        <p className="mt-1 text-sm text-primary-600">هذه المنطقة مخصصة لإدارة أسعار العملات</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-primary-100">
        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-danger"
          >
            {error}
          </div>
        )}

        <label htmlFor="admin-email" className="block text-sm font-semibold text-primary-800">
          البريد الإلكتروني
        </label>
        <input
          id="admin-email"
          type="email"
          autoComplete="email"
          dir="ltr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-primary-200 bg-primary-50 px-4 py-3 text-base text-primary-900 outline-none transition-colors focus:border-primary-500"
        />

        <label htmlFor="admin-password" className="mt-4 block text-sm font-semibold text-primary-800">
          كلمة المرور
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          dir="ltr"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-primary-200 bg-primary-50 px-4 py-3 text-base text-primary-900 outline-none transition-colors focus:border-primary-500"
        />

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-xl bg-primary-800 py-3 font-display text-base font-bold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
        </button>
      </form>
    </div>
  )
}
