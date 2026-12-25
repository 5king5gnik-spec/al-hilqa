import type { ReactElement } from 'react'

type TabId = 'home' | 'markets' | 'info'

interface NavItem {
  id: TabId
  label: string
  icon: ReactElement
}

function IconHome() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </svg>
  )
}

function IconMarkets() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19h16" />
      <path d="M6 16v-5M11 16V7M16 16v-8" />
    </svg>
  )
}

function IconInfo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  )
}

const items: NavItem[] = [
  { id: 'home', label: 'الرئيسية', icon: <IconHome /> },
  { id: 'markets', label: 'الأسعار', icon: <IconMarkets /> },
  { id: 'info', label: 'حول', icon: <IconInfo /> },
]

interface BottomNavProps {
  active: TabId
  onNavigate: (tab: TabId) => void
}

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-10 border-t border-primary-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
      aria-label="التنقل الرئيسي"
    >
      <div className="mx-auto flex max-w-xl items-stretch justify-around">
        {items.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-1 flex-col items-center gap-0.5 px-2 py-2.5 text-xs font-semibold transition-colors ${
                isActive ? 'text-primary-800' : 'text-primary-400'
              }`}
            >
              <span
                className={`rounded-xl px-4 py-0.5 transition-colors ${
                  isActive ? 'bg-primary-100' : ''
                }`}
              >
                {item.icon}
              </span>
              {item.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
