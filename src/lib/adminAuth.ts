import { supabase } from './supabase'

const ADMIN_USER_ID = '2a29dd8b-a10b-45a1-8388-2a996fba6b9a'

export const UNAUTHORIZED_MESSAGE = 'غير مصرح لك بالدخول إلى لوحة الإدارة'
export const INVALID_CREDENTIALS_MESSAGE = 'البريد الإلكتروني أو كلمة المرور غير صحيحة'

export type SessionCheck = { status: 'admin' } | { status: 'guest' } | { status: 'unauthorized' }

export type SignInResult = { ok: true } | { ok: false; message: string }

/** يتحقق من الجلسة المحفوظة ويسمح فقط بحساب المدير المحدد */
export async function checkAdminSession(): Promise<SessionCheck> {
  const { data, error } = await supabase.auth.getSession()
  if (error || !data.session?.user) return { status: 'guest' }

  const user = data.session.user
  if (user.id !== ADMIN_USER_ID) {
    await supabase.auth.signOut()
    return { status: 'unauthorized' }
  }
  return { status: 'admin' }
}

export async function signInAdmin(email: string, password: string): Promise<SignInResult> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) return { ok: false, message: INVALID_CREDENTIALS_MESSAGE }

  const user = data.user
  if (!user || user.id !== ADMIN_USER_ID) {
    await supabase.auth.signOut()
    return { ok: false, message: UNAUTHORIZED_MESSAGE }
  }
  return { ok: true }
}

export async function signOutAdmin(): Promise<void> {
  await supabase.auth.signOut()
}
