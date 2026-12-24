import { BottomNav } from './components/BottomNav'
import { HomeScreen } from './screens/HomeScreen'

export default function App() {
  return (
    <div className="min-h-dvh bg-primary-50">
      <HomeScreen lastUpdated={null} />
      <BottomNav />
    </div>
  )
}
