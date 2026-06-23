import { NavLink } from 'react-router-dom'
import { Home, Camera, Dumbbell, MessageCircle, User } from 'lucide-react'

const ITEMS = [
  { to: '/', icon: Home, label: 'Ana Sayfa', end: true },
  { to: '/analyze', icon: Camera, label: 'Analiz' },
  { to: '/workout', icon: Dumbbell, label: 'Antrenman' },
  { to: '/coach', icon: MessageCircle, label: 'AI Koç' },
  { to: '/profile', icon: User, label: 'Profil' },
]

export default function BottomNav() {
  return (
    <nav style={{
      position: 'sticky', bottom: 0, zIndex: 50,
      background: 'var(--bg)', borderTop: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', padding: '8px 6px 16px', gap: 2,
      transition: 'background .3s, border-color .3s',
    }}>
      {ITEMS.map(({ to, icon: Icon, label, end }) => (
        <NavLink key={to} to={to} end={end}
          style={({ isActive }) => ({
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 4, padding: '8px 2px', borderRadius: 14, textDecoration: 'none',
            background: isActive ? 'var(--nav-on-bg)' : 'transparent',
            transition: 'background .15s',
          })}>
          {({ isActive }) => (
            <>
              <Icon size={21} color={isActive ? 'var(--nav-on)' : 'var(--ink3)'} />
              <span style={{
                fontSize: 10, fontWeight: 500,
                color: isActive ? 'var(--nav-on)' : 'var(--ink3)',
              }}>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
