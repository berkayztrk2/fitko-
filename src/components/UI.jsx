import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export function Card({ children, style, hover = false, className = '', ...rest }) {
  return (
    <div
      className={`${hover ? 'card-hover' : ''} ${className}`.trim()}
      style={{
        background: 'var(--surface)', borderRadius: 'var(--r-lg)',
        border: '1px solid var(--border)', padding: '16px 18px',
        marginBottom: 12, transition: 'background .3s, border-color .3s',
        ...style,
      }} {...rest}>
      {children}
    </div>
  )
}

export function SectionLabel({ children, style }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 500, color: 'var(--ink3)',
      textTransform: 'uppercase', letterSpacing: '.4px', marginBottom: 10,
      ...style,
    }}>{children}</div>
  )
}

export function Button({ children, variant = 'primary', style, className = '', onPointerDown, ...rest }) {
  const variants = {
    primary: {
      background: 'var(--invert)', color: 'var(--invert-fg)', border: 'none',
    },
    accent: {
      background: 'var(--accent)', color: '#fff', border: 'none',
    },
    outline: {
      background: 'transparent', color: 'var(--accent)',
      border: '1.5px solid var(--accent)',
    },
    ghost: {
      background: 'transparent', color: 'var(--ink2)',
      border: '1.5px solid var(--border)',
    },
  }
  const handlePointerDown = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
    onPointerDown?.(e)
  }
  return (
    <button
      className={`btn ${variant === 'accent' ? 'btn-accent' : ''} ${className}`.trim()}
      style={{
        width: '100%', padding: 14, borderRadius: 'var(--r-pill)',
        fontSize: 14, fontWeight: 500, display: 'flex',
        alignItems: 'center', justifyContent: 'center', gap: 7,
        ...variants[variant], ...style,
      }}
      onPointerDown={handlePointerDown}
      {...rest}>
      {children}
    </button>
  )
}

export function ScreenHeader({ overline, title, right }) {
  return (
    <div className="glass" style={{
      padding: '18px 18px 12px', position: 'sticky', top: 0, zIndex: 40,
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
    }}>
      <div>
        {overline && (
          <div style={{ fontSize: 12, color: 'var(--ink3)', fontWeight: 500 }}>{overline}</div>
        )}
        <h1 style={{ fontSize: 21, fontWeight: 500, color: 'var(--ink)', marginTop: 1, letterSpacing: '-0.01em' }}>{title}</h1>
      </div>
      {right}
    </div>
  )
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button onClick={toggle} aria-label="Tema değiştir" className="btn" style={{
      width: 38, height: 38, borderRadius: '50%', background: 'var(--bg2)',
      border: '1px solid var(--border)', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: 0,
      transition: 'background .3s, transform .25s var(--ease-spring)',
    }}>
      <span key={theme} className="scale-in" style={{ display: 'inline-flex' }}>
        {theme === 'light'
          ? <Moon size={17} color="var(--ink2)" />
          : <Sun size={17} color="var(--ink2)" />}
      </span>
    </button>
  )
}

export function Pill({ children, bg, color, style }) {
  return (
    <span style={{
      padding: '4px 11px', borderRadius: 'var(--r-pill)',
      fontSize: 11, fontWeight: 500, background: bg, color, ...style,
    }}>{children}</span>
  )
}
