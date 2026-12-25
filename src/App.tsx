import { useCallback, useEffect, useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { HomeScreen } from './screens/HomeScreen'
import { AdminShell } from './screens/AdminShell'
import { InfoSection } from './screens/InfoSection'
import { fetchRates } from './lib/rates'
import type { CurrencyRate } from './types'

type Screen = 'home' | 'markets' | 'info' | 'admin'

const screenToTab: Record<string, 'home' | 'markets' | 'info'> = {
  home: 'home',
  markets: 'markets',
  info: 'info',
  admin: 'info',
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [rates, setRates] = useState<CurrencyRate[]>([])
  const [lastUpdated, setLastUpdated] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadRates = useCallback(async () => {
    try {
      const result = await fetchRates()
      setRates(result.rates)
      setLastUpdated(result.lastUpdated)
      setError(null)
    } catch {
      setError('تعذر تحميل الأسعار، حاول التحديث لاحقاً')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadRates()
  }, [loadRates])

  const openAdmin = useCallback(() => setScreen('admin'), [])
  const backToHome = useCallback(() => setScreen('home'), [])

  return (
    <div className="min-h-dvh bg-primary-50">
      {screen === 'home' && (
        <HomeScreen rates={rates} lastUpdated={lastUpdated} loading={loading} error={error} />
      )}
      {screen === 'markets' && (
        <HomeScreen rates={rates} lastUpdated={lastUpdated} loading={loading} error={error} />
      )}
      {screen === 'info' && <InfoSection onAdminClick={openAdmin} />}
      {screen === 'admin' && <AdminShell onBack={backToHome} onDataChanged={loadRates} />}
      <BottomNav
        active={screenToTab[screen]}
        onNavigate={(tab) => setScreen(tab)}
      />
    </div>
  )
}
