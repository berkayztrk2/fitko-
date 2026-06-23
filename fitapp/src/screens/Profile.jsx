import { useNavigate } from 'react-router-dom'
import { RefreshCw } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { ScreenHeader, Card, SectionLabel, Button, ThemeToggle } from '../components/UI'
import { ACTIVITY } from '../lib/calc'

export default function Profile() {
  const nav = useNavigate()
  const { profile, derived, resetProfile } = useUser()
  if (!profile || !derived) return null

  const { macros, targetCal, bmi, cat } = derived

  const reset = () => {
    if (confirm('Profilini sıfırlayıp yeniden onboarding yapmak istediğine emin misin?')) {
      resetProfile()
      nav('/onboarding')
    }
  }

  return (
    <div className="fade-in">
      <ScreenHeader overline="Hesabım" title="Profil" right={<ThemeToggle />} />

      <div style={{ padding: '0 16px' }}>
        {/* Profil kartı */}
        <Card style={{ background: 'var(--invert)', borderColor: 'var(--invert)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 50, height: 50, borderRadius: '50%', background: 'var(--bg2)', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 500, color: 'var(--ink)',
            }}>
              {profile.gender === 'female' ? 'K' : 'E'}
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--invert-fg)' }}>Kullanıcı</div>
              <div style={{ fontSize: 12, color: 'var(--invert-fg)', opacity: .55, marginTop: 2 }}>
                Hedef: {profile.goalLabel}
              </div>
              <span style={{
                background: 'var(--accent)', color: '#fff', fontSize: 11, fontWeight: 500,
                padding: '3px 10px', borderRadius: 'var(--r-pill)', display: 'inline-block', marginTop: 6,
              }}>BKİ {bmi.toFixed(1)} — {cat.label}</span>
            </div>
          </div>
        </Card>

        {/* Vücut bilgileri */}
        <Card>
          <SectionLabel>Vücut bilgileri</SectionLabel>
          <Row label="Boy" value={`${profile.heightCm} cm`} />
          <Divider />
          <Row label="Kilo" value={`${profile.weightKg} kg`} />
          <Divider />
          <Row label="Yaş" value={profile.age} />
          <Divider />
          <Row label="Cinsiyet" value={profile.gender === 'female' ? 'Kadın' : 'Erkek'} />
          <Divider />
          <Row label="Aktivite" value={ACTIVITY[profile.activity].label} />
        </Card>

        {/* Günlük hedefler */}
        <Card>
          <SectionLabel>Günlük hedefler</SectionLabel>
          <Bar label="Kalori" value={`${targetCal.toLocaleString('tr-TR')} kal`} color="var(--accent)" pct={55} />
          <Bar label="Protein" value={`${macros.protein}g`} color="var(--blue)" pct={70} />
          <Bar label="Karbonhidrat" value={`${macros.carbs}g`} color="var(--amber)" pct={48} />
          <Bar label="Yağ" value={`${macros.fat}g`} color="var(--red)" pct={55} />
        </Card>

        <Button variant="ghost" onClick={reset}>
          <RefreshCw size={14} /> Hedefi değiştir / sıfırla
        </Button>
        <div style={{ height: 12 }} />
      </div>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '2px 0' }}>
      <span style={{ color: 'var(--ink2)' }}>{label}</span>
      <span style={{ fontWeight: 500, color: 'var(--ink)' }}>{value}</span>
    </div>
  )
}
function Divider() {
  return <div style={{ height: '1px', background: 'var(--border)', margin: '10px 0' }} />
}
function Bar({ label, value, color, pct }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
        <span style={{ color: 'var(--ink2)' }}>{label}</span>
        <span style={{ fontWeight: 500, color }}>{value}</span>
      </div>
      <div style={{ height: 5, background: 'var(--surface2)', borderRadius: 3 }}>
        <div style={{ height: 5, borderRadius: 3, background: color, width: `${pct}%` }} />
      </div>
    </div>
  )
}
