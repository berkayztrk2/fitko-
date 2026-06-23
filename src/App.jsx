import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { UserProvider, useUser } from './context/UserContext'
import BottomNav from './components/BottomNav'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import Analyze from './screens/Analyze'
import Workout from './screens/Workout'
import Coach from './screens/Coach'
import Profile from './screens/Profile'
import Settings from './screens/Settings'

// Profil yoksa onboarding'e yönlendiren koruyucu
function RequireProfile({ children }) {
  const { profile } = useUser()
  if (!profile) return <Navigate to="/onboarding" replace />
  return children
}

function Shell() {
  const location = useLocation()
  const { profile } = useUser()
  const isOnboarding = location.pathname === '/onboarding'
  const showNav = profile && !isOnboarding

  return (
    <>
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/" element={<RequireProfile><Home /></RequireProfile>} />
        <Route path="/analyze" element={<RequireProfile><Analyze /></RequireProfile>} />
        <Route path="/workout" element={<RequireProfile><Workout /></RequireProfile>} />
        <Route path="/coach" element={<RequireProfile><Coach /></RequireProfile>} />
        <Route path="/profile" element={<RequireProfile><Profile /></RequireProfile>} />
        <Route path="/settings" element={<RequireProfile><Settings /></RequireProfile>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {showNav && <BottomNav />}
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <HashRouter>
          <Shell />
        </HashRouter>
      </UserProvider>
    </ThemeProvider>
  )
}
