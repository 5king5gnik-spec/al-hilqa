import { useEffect, useState } from 'react'
import {
  addUnit,
  listUnits,
  updateUnit,
  type AdminPriceUnit,
} from '../lib/adminRates'
import { signOutAdmin } from '../lib/adminAuth'
import { formatDateTime } from '../lib/currency'

interface AdminPanelProps {
  onSignOut: () => void
  onDataChanged: () => void
}

interface DraftForm {
  name: string
  price: string
  sortOrder: string
}

const emptyDraft: DraftForm = { name: '', price: '', sortOrder: '' }

function validateName(name: string): string | null {
  if (!name.trim()) return 'اسم العملة مطلوب ولا يمكن أن يكون فارغاً'
  return null
}

function validatePrice(price: string): string | null {
  const value = Number(price)
  if (!price.trim() || !Number.isFinite(value) || value <= 0) return 'السعر يجب أن يكون رقماً أكبر من صفر'
  return null
}

function validateSortOrder(sortOrder: string): string | null {
  if (!sortOrder.trim()) return null
  if (!Number.isInteger(Number(sortOrder))) return 'الترتيب يجب أن يكون عدداً صحيحاً'
  return null
}

export function AdminPanel({ onSignOut, onDataChanged }: AdminPanelProps) {
  const [units, setUnits] = useState<AdminPriceUnit[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [draft, setDraft] = useState<DraftForm>(emptyDraft)
  const [draftErrors, setDraftErrors] = useState<Partial<DraftForm>>({})
  const [savingDraft, setSavingDraft] = useState(false)

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editDraft, setEditDraft] = useState<DraftForm>(emptyDraft)
  const [editErrors, setEditErrors] = useState<Partial<DraftForm>>({})
  const [savingEdit, setSavingEdit] = useState(false)

  const [togglingId, setTogglingId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  async function refresh(showMessage = false) {
    setLoadError(null)
    try {
      const rows = await listUnits()
      setUnits(rows)
      if (showMessage) setFeedback({ type: 'success', message: 'تم تحديث القائمة' })
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? `تعذر تحميل العملات: ${err.message}`
          : 'تعذر تحميل العملات، حاول التحديث لاحقاً',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  function clearFeedback() {
    if (feedback) setFeedback(null)
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    clearFeedback()
    const errors: Partial<DraftForm> = {}
    const nameError = validateName(draft.name)
    const priceError = validatePrice(draft.price)
    const sortError = validateSortOrder(draft.sortOrder)
    if (nameError) errors.name = nameError
    if (priceError) errors.price = priceError
    if (sortError) errors.sortOrder = sortError
    setDraftErrors(errors)
    if (Object.keys(errors).length > 0) return

    setSavingDraft(true)
    try {
      const row = await addUnit({
        name: draft.name.trim(),
        price: Number(draft.price),
        sortOrder: draft.sortOrder.trim() ? Number(draft.sortOrder) : null,
      })
      setDraft(emptyDraft)
      setDraftErrors({})
      setFeedback({ type: 'success', message: `تمت إضافة العملة «${row.name}» بنجاح` })
      await refresh()
      onDataChanged()
    } catch (err) {
      setFeedback({
        type: 'error',
        message: `فشل حفظ العملة: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`,
      })
    } finally {
      setSavingDraft(false)
    }
  }

  function startEdit(unit: AdminPriceUnit) {
    clearFeedback()
    setEditingId(unit.id)
    setEditErrors({})
    setEditDraft({
      name: unit.name,
      price: String(unit.price),
      sortOrder: unit.sort_order === null ? '' : String(unit.sort_order),
    })
  }

  function cancelEdit() {
    setEditingId(null)
    setEditErrors({})
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault()
    if (!editingId) return
    clearFeedback()
    const errors: Partial<DraftForm> = {}
    const nameError = validateName(editDraft.name)
    const priceError = validatePrice(editDraft.price)
    const sortError = validateSortOrder(editDraft.sortOrder)
    if (nameError) errors.name = nameError
    if (priceError) errors.price = priceError
    if (sortError) errors.sortOrder = sortError
    setEditErrors(errors)
    if (Object.keys(errors).length > 0) return

    setSavingEdit(true)
    try {
      const row = await updateUnit(editingId, {
        name: editDraft.name.trim(),
        price: Number(editDraft.price),
        sort_order: editDraft.sortOrder.trim() ? Number(editDraft.sortOrder) : null,
      })
      setEditingId(null)
      setEditErrors({})
      setFeedback({ type: 'success', message: `تم حفظ التغييرات على «${row.name}» بنجاح` })
      await refresh()
      onDataChanged()
    } catch (err) {
      setFeedback({
        type: 'error',
        message: `فشل حفظ التغييرات: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`,
      })
    } finally {
      setSavingEdit(false)
    }
  }

  async function handleToggle(unit: AdminPriceUnit) {
    clearFeedback()
    setTogglingId(unit.id)
    try {
      const row = await updateUnit(unit.id, { is_active: !unit.is_active })
      setFeedback({
        type: 'success',
        message: row.is_active ? `تم إظهار «${row.name}» للجمهور` : `تم إخفاء «${row.name}» عن الجمهور`,
      })
      await refresh()
      onDataChanged()
    } catch (err) {
      setFeedback({
        type: 'error',
        message: `فشل تغيير حالة الظهور: ${err instanceof Error ? err.message : 'خطأ غير معروف'}`,
      })
    } finally {
      setTogglingId(null)
    }
  }

  async function handleSignOut() {
    await signOutAdmin()
    onSignOut()
  }

  const busy = savingDraft || savingEdit

  return (
    <div className="mx-auto w-full max-w-xl px-4 pb-24 pt-6">
      {/* الترويسة */}
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary-900">لوحة الإدارة</h1>
          <p className="text-sm font-medium text-primary-600">إدارة أسعار العملات</p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="rounded-xl border border-primary-200 bg-white px-4 py-2 text-sm font-bold text-primary-700 transition-colors hover:bg-primary-50"
        >
          تسجيل الخروج
        </button>
      </header>

      {/* رسائل النجاح والفشل */}
      {feedback && (
        <div
          role="status"
          className={`mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${
            feedback.type === 'success'
              ? 'bg-green-50 text-success'
              : 'bg-red-50 text-danger'
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* إضافة عملة جديدة */}
      <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-primary-100">
        <h2 className="font-display text-lg font-bold text-primary-900">إضافة عملة جديدة</h2>
        <form onSubmit={handleAdd} className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="new-name" className="block text-sm font-semibold text-primary-800">
              اسم العملة
            </label>
            <input
              id="new-name"
              type="text"
              value={draft.name}
              onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-primary-200 bg-primary-50 px-3 py-2.5 text-base text-primary-900 outline-none transition-colors focus:border-primary-500"
            />
            {draftErrors.name && <p className="mt-1 text-xs font-semibold text-danger">{draftErrors.name}</p>}
          </div>
          <div>
            <label htmlFor="new-price" className="block text-sm font-semibold text-primary-800">
              السعر (د.ل)
            </label>
            <input
              id="new-price"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={draft.price}
              onChange={(e) => setDraft((d) => ({ ...d, price: e.target.value }))}
              className="nums mt-1 w-full rounded-xl border border-primary-200 bg-primary-50 px-3 py-2.5 text-base text-primary-900 outline-none transition-colors focus:border-primary-500"
            />
            {draftErrors.price && <p className="mt-1 text-xs font-semibold text-danger">{draftErrors.price}</p>}
          </div>
          <div>
            <label htmlFor="new-sort" className="block text-sm font-semibold text-primary-800">
              ترتيب الظهور
            </label>
            <input
              id="new-sort"
              type="number"
              inputMode="numeric"
              step="1"
              value={draft.sortOrder}
              onChange={(e) => setDraft((d) => ({ ...d, sortOrder: e.target.value }))}
              className="nums mt-1 w-full rounded-xl border border-primary-200 bg-primary-50 px-3 py-2.5 text-base text-primary-900 outline-none transition-colors focus:border-primary-500"
            />
            {draftErrors.sortOrder && (
              <p className="mt-1 text-xs font-semibold text-danger">{draftErrors.sortOrder}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-primary-800 py-2.5 font-display text-base font-bold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-3"
          >
            {savingDraft ? 'جارٍ الإضافة...' : 'إضافة العملة'}
          </button>
        </form>
      </section>

      {/* قائمة العملات */}
      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-primary-900">جميع العملات</h2>
          <span className="text-xs font-medium text-primary-500">تشمل العملات المخفية</span>
        </div>

        {loading ? (
          <div className="grid gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-20 animate-pulse rounded-2xl bg-primary-100/70" />
            ))}
          </div>
        ) : loadError ? (
          <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-danger">{loadError}</div>
        ) : units.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-primary-200 bg-white/60 px-6 py-8 text-center">
            <p className="font-display text-base font-bold text-primary-800">لا توجد عملات بعد</p>
            <p className="mt-1 text-sm text-primary-600">أضف أول عملة من النموذج أعلاه</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {units.map((unit) => (
              <div
                key={unit.id}
                className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-primary-100"
              >
                {editingId === unit.id ? (
                  <form onSubmit={handleSaveEdit} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label htmlFor={`edit-name-${unit.id}`} className="block text-xs font-semibold text-primary-700">
                        الاسم
                      </label>
                      <input
                        id={`edit-name-${unit.id}`}
                        type="text"
                        value={editDraft.name}
                        onChange={(e) => setEditDraft((d) => ({ ...d, name: e.target.value }))}
                        className="mt-1 w-full rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-sm text-primary-900 outline-none focus:border-primary-500"
                      />
                      {editErrors.name && <p className="mt-1 text-xs font-semibold text-danger">{editErrors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor={`edit-price-${unit.id}`} className="block text-xs font-semibold text-primary-700">
                        السعر
                      </label>
                      <input
                        id={`edit-price-${unit.id}`}
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="any"
                        value={editDraft.price}
                        onChange={(e) => setEditDraft((d) => ({ ...d, price: e.target.value }))}
                        className="nums mt-1 w-full rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-sm text-primary-900 outline-none focus:border-primary-500"
                      />
                      {editErrors.price && <p className="mt-1 text-xs font-semibold text-danger">{editErrors.price}</p>}
                    </div>
                    <div>
                      <label htmlFor={`edit-sort-${unit.id}`} className="block text-xs font-semibold text-primary-700">
                        الترتيب
                      </label>
                      <input
                        id={`edit-sort-${unit.id}`}
                        type="number"
                        inputMode="numeric"
                        step="1"
                        value={editDraft.sortOrder}
                        onChange={(e) => setEditDraft((d) => ({ ...d, sortOrder: e.target.value }))}
                        className="nums mt-1 w-full rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-sm text-primary-900 outline-none focus:border-primary-500"
                      />
                      {editErrors.sortOrder && (
                        <p className="mt-1 text-xs font-semibold text-danger">{editErrors.sortOrder}</p>
                      )}
                    </div>
                    <div className="flex gap-2 sm:col-span-3">
                      <button
                        type="submit"
                        disabled={busy}
                        className="flex-1 rounded-xl bg-primary-800 py-2 text-sm font-bold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {savingEdit ? 'جارٍ الحفظ...' : 'حفظ التعديلات'}
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        disabled={busy}
                        className="flex-1 rounded-xl border border-primary-200 py-2 text-sm font-bold text-primary-700 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        إلغاء
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-display text-base font-bold text-primary-900">{unit.name}</p>
                        <p className="nums text-xs text-primary-500">
                          ترتيب: {unit.sort_order === null ? '—' : unit.sort_order} · آخر تحديث:{' '}
                          {formatDateTime(unit.updated_at)}
                        </p>
                      </div>
                      <div className="text-left" dir="ltr">
                        <p className="nums font-display text-lg font-extrabold text-primary-800">
                          {unit.price.toFixed(2)}
                        </p>
                        <p className="text-xs font-medium text-primary-500">د.ل</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 border-t border-dashed border-primary-100 pt-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          unit.is_active
                            ? 'bg-green-100 text-success'
                            : 'bg-primary-100 text-primary-600'
                        }`}
                      >
                        {unit.is_active ? 'ظاهرة' : 'مخفية'}
                      </span>
                      <button
                        type="button"
                        onClick={() => startEdit(unit)}
                        disabled={busy || togglingId !== null}
                        className="mr-auto rounded-lg border border-primary-200 px-3 py-1.5 text-xs font-bold text-primary-700 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        تعديل
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggle(unit)}
                        disabled={busy || togglingId !== null}
                        className="rounded-lg border border-primary-200 px-3 py-1.5 text-xs font-bold text-primary-700 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {togglingId === unit.id
                          ? 'جارٍ التنفيذ...'
                          : unit.is_active
                            ? 'إخفاء'
                            : 'إظهار'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
