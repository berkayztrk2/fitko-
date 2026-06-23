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
    <>
      {/* Spacer to prevent content from hiding behind fixed nav */}
      <div style={{ height: 72 }} />
      <nav className="glass" style={{
        position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 420, zIndex: 50,
        borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', padding: '8px 6px 16px', gap: 2,
      }}>
        {ITEMS.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `bn-item ${isActive ? 'is-active' : ''}`}
            style={({ isActive }) => ({
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 4, padding: '8px 2px', borderRadius: 14, textDecoration: 'none',
              background: isActive ? 'var(--nav-on-bg)' : 'transparent',
            })}
          >
            {({ isActive }) => (
              <>
                <Icon className="bn-icon" size={21}
                  color={isActive ? 'var(--nav-on)' : 'var(--ink3)'} />
                <span style={{
                  fontSize: 10, fontWeight: 500,
                  color: isActive ? 'var(--nav-on)' : 'var(--ink3)',
                  transition: 'color .2s',
                }}>{label}</span>
                <span className="bn-dot" />
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  )
}
