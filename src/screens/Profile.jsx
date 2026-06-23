import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Settings, BarChart3 } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { ScreenHeader, Card, SectionLabel, Button } from '../components/UI'
import { ACTIVITY } from '../lib/calc'
import { WeeklyChart, MonthlyChart, DayDetailSheet, WeekDetailSheet } from '../components/StatsCharts'

export default function Profile() {
  const nav = useNavigate()
  const { profile, derived } = useUser()
  const [tab, setTab] = useState('week')
  const [dayDetail, setDayDetail] = useState(null)
  const [weekDetail, setWeekDetail] = useState(null)
  if (!profile || !derived) return null

  const { macros, targetCal, bmi, cat } = derived

  const settingsBtn = (
    <button onClick={() => nav('/settings')} className="btn" aria-label="Ayarlar" style={{
      width: 38, height: 38, borderRadius: '50%', background: 'var(--bg2)',
      border: '1px solid var(--border)', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: 0,
      transition: 'background .3s, transform .25s var(--ease-spring)',
    }}>
      <Settings size={17} color="var(--ink2)" />
    </button>
  )

  return (
    <div className="fade-in">
      <ScreenHeader overline="Hesabım" title="Profil" right={settingsBtn} />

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

        {/* Antrenman istatistikleri */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <BarChart3 size={15} color="var(--accent)" />
              <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--ink3)', textTransform: 'uppercase', letterSpacing: '.4px' }}>
                Antrenman istatistikleri
              </span>
            </div>
            <div style={{ display: 'flex', background: 'var(--bg)', borderRadius: 'var(--r-pill)', padding: 2, border: '1px solid var(--border)' }}>
              {[{ key: 'week', label: 'Hafta' }, { key: 'month', label: 'Ay' }].map(t => (
                <button key={t.key} onClick={() => setTab(t.key)} style={{
                  padding: '5px 14px', borderRadius: 'var(--r-pill)', border: 'none',
                  fontSize: 12, fontWeight: 500, cursor: 'pointer',
                  background: tab === t.key ? 'var(--accent)' : 'transparent',
                  color: tab === t.key ? '#fff' : 'var(--ink3)',
                  transition: 'all .2s var(--ease-out)',
                }}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {tab === 'week'
            ? <WeeklyChart onDayTap={setDayDetail} />
            : <MonthlyChart onWeekTap={setWeekDetail} />
          }

          <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--ink3)', marginTop: 12 }}>
            {tab === 'week' ? 'Güne dokun → detay gör' : 'Haftaya dokun → detay gör'}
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

        <Button variant="ghost" onClick={() => nav('/settings')}>
          <Settings size={14} /> Ayarlar
        </Button>
        <div style={{ height: 12 }} />
      </div>

      {dayDetail && <DayDetailSheet data={dayDetail} onClose={() => setDayDetail(null)} />}
      {weekDetail && <WeekDetailSheet data={weekDetail} onClose={() => setWeekDetail(null)} />}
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
