import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Moon, Sun, User, RefreshCw, Trash2, Key,
  ChevronRight, Shield, Info, Smartphone,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useUser } from '../context/UserContext'
import { ACTIVITY, GOALS } from '../lib/calc'

export default function Settings() {
  const nav = useNavigate()
  const { theme, toggle } = useTheme()
  const { profile, derived, resetProfile } = useUser()
  const [showApiKey, setShowApiKey] = useState(false)
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('fitkoc-api-key') || '')
  const [confirmReset, setConfirmReset] = useState(false)

  const saveApiKey = () => {
    if (apiKey.trim()) localStorage.setItem('fitkoc-api-key', apiKey.trim())
    else localStorage.removeItem('fitkoc-api-key')
    setShowApiKey(false)
  }

  const handleReset = () => {
    if (!confirmReset) { setConfirmReset(true); return }
    resetProfile()
    nav('/onboarding')
  }

  return (
    <div className="fade-in" style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <div className="glass" style={{
        padding: '18px 18px 12px', position: 'sticky', top: 0, zIndex: 40,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button onClick={() => nav(-1)} className="btn" style={{
          width: 36, height: 36, borderRadius: '50%', background: 'var(--surface)',
          border: '1px solid var(--border)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', padding: 0,
        }}>
          <ArrowLeft size={18} color="var(--ink)" />
        </button>
        <h1 style={{ fontSize: 21, fontWeight: 500, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
          Ayarlar
        </h1>
      </div>

      <div style={{ padding: '8px 16px 32px' }}>
        {/* Profil özet */}
        {profile && derived && (
          <div style={{
            background: 'var(--surface)', borderRadius: 'var(--r-lg)',
            border: '1px solid var(--border)', padding: '16px 18px', marginBottom: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--accent), #43e97b)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <User size={22} color="#fff" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink)' }}>
                  {profile.gender === 'female' ? 'Kadın' : 'Erkek'} · {profile.age} yaş
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink2)', marginTop: 2 }}>
                  {profile.heightCm} cm · {profile.weightKg} kg · BKİ {derived.bmi.toFixed(1)}
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 2 }}>
                  {ACTIVITY[profile.activity]?.label} · {GOALS[profile.goal]?.label}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Görünüm */}
        <SectionTitle>Görünüm</SectionTitle>
        <SettingsCard>
          <SettingsRow
            icon={theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            label="Tema"
            value={theme === 'light' ? 'Açık' : 'Koyu'}
            onClick={toggle}
          />
        </SettingsCard>

        {/* Uygulama */}
        <SectionTitle>Uygulama</SectionTitle>
        <SettingsCard>
          <SettingsRow
            icon={<Smartphone size={18} />}
            label="PWA olarak kur"
            desc="Telefona uygulama gibi ekle"
            onClick={() => {
              if (window.deferredPrompt) {
                window.deferredPrompt.prompt()
              } else {
                alert('Tarayıcı menüsünden "Ana ekrana ekle" seçeneğini kullan.')
              }
            }}
          />
          <Divider />
          <SettingsRow
            icon={<Key size={18} />}
            label="API Anahtarı"
            desc="Claude AI için"
            value={apiKey ? '••••' + apiKey.slice(-4) : 'Yok'}
            onClick={() => setShowApiKey(!showApiKey)}
          />
          {showApiKey && (
            <div style={{ padding: '0 0 4px', marginTop: -4 }}>
              <input
                type="password"
                placeholder="sk-ant-..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                style={{
                  width: '100%', padding: '10px 12px', border: '1.5px solid var(--inp-border)',
                  borderRadius: 'var(--r-md)', background: 'var(--inp-bg)', color: 'var(--ink)',
                  fontSize: 13, outline: 'none', marginBottom: 8,
                }}
              />
              <button onClick={saveApiKey} className="btn btn-accent" style={{
                width: '100%', padding: 10, borderRadius: 'var(--r-pill)',
                fontSize: 13, fontWeight: 500, background: 'var(--accent)', color: '#fff', border: 'none',
              }}>
                Kaydet
              </button>
            </div>
          )}
        </SettingsCard>

        {/* Veri */}
        <SectionTitle>Veri yönetimi</SectionTitle>
        <SettingsCard>
          <SettingsRow
            icon={<RefreshCw size={18} />}
            label="Hedefi değiştir"
            desc="Onboarding'i yeniden başlat"
            onClick={() => { resetProfile(); nav('/onboarding') }}
          />
          <Divider />
          <SettingsRow
            icon={<Trash2 size={18} color="var(--red)" />}
            label={confirmReset ? 'Emin misin? Tekrar dokun' : 'Tüm verileri sil'}
            labelColor={confirmReset ? 'var(--red)' : undefined}
            desc="Profil, antrenman geçmişi, programlar"
            onClick={handleReset}
          />
        </SettingsCard>

        {/* Hakkında */}
        <SectionTitle>Hakkında</SectionTitle>
        <SettingsCard>
          <SettingsRow
            icon={<Shield size={18} />}
            label="Gizlilik"
            desc="Tüm veriler cihazında saklanır"
          />
          <Divider />
          <SettingsRow
            icon={<Info size={18} />}
            label="FitKoç"
            value="v1.0.0"
          />
        </SettingsCard>

        <div style={{ height: 20 }} />
      </div>
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 600, color: 'var(--ink3)',
      textTransform: 'uppercase', letterSpacing: '.5px',
      padding: '16px 4px 8px',
    }}>
      {children}
    </div>
  )
}

function SettingsCard({ children }) {
  return (
    <div style={{
      background: 'var(--surface)', borderRadius: 'var(--r-lg)',
      border: '1px solid var(--border)', padding: '4px 16px',
      marginBottom: 4,
    }}>
      {children}
    </div>
  )
}

function SettingsRow({ icon, label, labelColor, desc, value, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '14px 0', cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <div style={{ color: 'var(--ink2)', flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: labelColor || 'var(--ink)' }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 1 }}>{desc}</div>}
      </div>
      {value && (
        <span style={{ fontSize: 13, color: 'var(--ink3)', marginRight: 2 }}>{value}</span>
      )}
      {onClick && <ChevronRight size={16} color="var(--ink3)" />}
    </div>
  )
}

function Divider() {
  return <div style={{ height: 1, background: 'var(--border)', marginLeft: 42 }} />
}
