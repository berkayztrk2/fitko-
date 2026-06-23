import { useNavigate } from 'react-router-dom'
import {
  Flame, Droplet, TrendingUp, Lightbulb, Plus, Dumbbell,
  Sun, Soup, Apple, Moon, User,
} from 'lucide-react'
import { useUser } from '../context/UserContext'
import { ThemeToggle, Card, SectionLabel, Button, Pill } from '../components/UI'
import CalorieRing from '../components/CalorieRing'
import MacroBar from '../components/MacroBar'

const TIPS = {
  lose: 'Kilo verirken protein yüksek tutmak kas kaybını önler. Öğün atlamaktansa porsiyonları küçült.',
  maintain: 'Dengeyi korumak için öğün düzenin sabit kalsın. Günde 8-10 bin adım hedefle.',
  muscle: 'Kas için her öğünde protein al. Antrenman sonrası 30 dk içinde protein alımı kritik.',
  gain: 'Kilo almak için 5-6 küçük öğün, 3 büyük öğünden daha etkili. Kalori yoğun gıdalar seç.',
}

const MEAL_ICONS = [
  { icon: Sun, bg: 'var(--amber-soft)', color: 'var(--amber)' },
  { icon: Soup, bg: 'var(--accent-soft)', color: 'var(--accent)' },
  { icon: Apple, bg: 'var(--amber-soft)', color: 'var(--amber)' },
  { icon: Moon, bg: 'var(--bg2)', color: 'var(--ink3)' },
]

export default function Home() {
  const nav = useNavigate()
  const { profile, derived, consumed, waterMl, burnedCal, addWater, resetWater } = useUser()
  if (!profile || !derived) return null

  const { targetCal, macros, water, goalInfo } = derived
  const waterL = (waterMl / 1000).toFixed(1)
  const waterFilled = Math.round(waterMl / (water * 1000 / 7))
  const remaining = Math.max(0, targetCal - consumed.calories)

  return (
    <div className="fade-in">
      <div className="glass" style={{
        padding: '18px 18px 12px', position: 'sticky', top: 0, zIndex: 40,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--ink3)', fontWeight: 500 }}>Bugün</div>
          <h1 style={{ fontSize: 20, fontWeight: 500, color: 'var(--ink)', marginTop: 1, letterSpacing: '-0.01em' }}>Merhaba 👋</h1>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <ThemeToggle />
          <button onClick={() => nav('/profile')} aria-label="Profil" className="btn" style={{
            width: 38, height: 38, borderRadius: '50%', background: 'var(--accent-soft)',
            border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
          }}>
            <User size={17} color="var(--accent)" />
          </button>
        </div>
      </div>

      <div className="stagger" style={{ padding: '0 16px' }}>
        {/* Kalori kartı */}
        <Card hover>
          <SectionLabel>Günlük kalori</SectionLabel>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 38, fontWeight: 500, color: 'var(--ink)', lineHeight: 1 }}>
                {consumed.calories.toLocaleString('tr-TR')}
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink3)', marginTop: 4 }}>
                / {targetCal.toLocaleString('tr-TR')} kal hedef
              </div>
            </div>
            <CalorieRing consumed={consumed.calories} target={targetCal} size={90} />
          </div>
          <MacroBar label="Protein" current={consumed.protein} target={macros.protein} color="var(--blue)" />
          <MacroBar label="Karbonhidrat" current={consumed.carbs} target={macros.carbs} color="var(--amber)" />
          <MacroBar label="Yağ" current={consumed.fat} target={macros.fat} color="var(--red)" />
        </Card>

        {/* İstatistikler */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
          <Card style={{ marginBottom: 0, padding: '14px' }}>
            <div style={{ fontSize: 11, color: 'var(--ink3)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Droplet size={12} color="var(--blue)" /> Su
            </div>
            <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--blue)', marginTop: 3 }}>{waterL} L</div>
            <div style={{ fontSize: 11, color: 'var(--ink3)' }}>/ {water}L hedef</div>
            <div style={{ display: 'flex', gap: 3, marginTop: 8 }}>
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} style={{
                  flex: 1, height: 9, borderRadius: 5,
                  background: i < waterFilled ? 'var(--blue)' : 'var(--surface2)',
                }} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              <button onClick={() => addWater(250)} style={waterBtn}>+250</button>
              <button onClick={() => addWater(500)} style={waterBtn}>+500</button>
              <button onClick={resetWater} style={{ ...waterBtn, flex: '0 0 auto', padding: '4px 8px' }}>↺</button>
            </div>
          </Card>
          <Card style={{ marginBottom: 0, padding: '14px' }}>
            <div style={{ fontSize: 11, color: 'var(--ink3)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Flame size={12} color="var(--amber)" /> Yakılan
            </div>
            <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--amber)', marginTop: 3 }}>{burnedCal}</div>
            <div style={{ fontSize: 11, color: 'var(--ink3)' }}>kal · antrenman</div>
            <div style={{ marginTop: 10 }}>
              <Pill bg="var(--accent-soft)" color="var(--accent)" style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <TrendingUp size={11} /> {goalInfo.adjust >= 0 ? '+' : ''}{goalInfo.adjust} kal
              </Pill>
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 10 }}>BKİ {derived.bmi.toFixed(1)} · {derived.cat.label}</div>
          </Card>
        </div>

        {/* Öğünler */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink)' }}>Bugünkü öğünler</div>
            <button onClick={() => nav('/analyze')} style={{
              fontSize: 12, color: 'var(--accent)', background: 'var(--accent-soft)',
              border: 'none', padding: '5px 12px', borderRadius: 'var(--r-pill)', fontWeight: 500,
            }}>+ Ekle</button>
          </div>
          <MealRow icon={MEAL_ICONS[0]} name="Kahvaltı" sub="Yulaf, yumurta, muz, fıstık ezmesi" cal={680} />
          <MealRow icon={MEAL_ICONS[1]} name="Öğle" sub="Tavuk göğsü, pilav, salata" cal={720} />
          <MealRow icon={MEAL_ICONS[2]} name="Ara öğün" sub="Kuruyemiş, protein bar" cal={240} />
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
            border: '1.5px dashed var(--inp-border)', borderRadius: 'var(--r-md)', marginTop: 8,
          }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Moon size={16} color="var(--ink3)" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink3)' }}>Akşam</div>
              <div style={{ fontSize: 11, color: 'var(--ink3)' }}>{remaining.toLocaleString('tr-TR')} kal kaldı</div>
            </div>
            <button onClick={() => nav('/analyze')} style={{
              fontSize: 11, padding: '5px 10px', borderRadius: 'var(--r-pill)',
              background: 'var(--invert)', color: 'var(--invert-fg)', border: 'none',
            }}>Ekle</button>
          </div>
        </Card>

        {/* Antrenman özeti */}
        <Card>
          <SectionLabel style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Bugünün antrenmanı
            <Pill bg="var(--accent-soft)" color="var(--accent)">Hazır</Pill>
          </SectionLabel>
          <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--ink)', marginBottom: 4 }}>
            {derived.goalInfo.label.includes('Kas') || derived.goalInfo.label.includes('alma') ? 'Hacim programı' : 'Kuvvet programı'}
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink3)', marginBottom: 12 }}>Hedefe özel egzersizler · kas haritası ile</div>
          <Button variant="primary" onClick={() => nav('/workout')}>
            <Dumbbell size={15} /> Antrenmanı aç
          </Button>
        </Card>

        {/* İpucu */}
        <Card style={{ background: 'var(--invert)', borderColor: 'var(--invert)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <Lightbulb size={20} color="#EF9F27" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 500, color: '#EF9F27', marginBottom: 4 }}>Günün ipucu</div>
              <div style={{ fontSize: 13, color: 'var(--invert-fg)', opacity: .8, lineHeight: 1.55 }}>
                {TIPS[profile.goal]}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

function MealRow({ icon, name, sub, cal }) {
  const Icon = icon.icon
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
      borderBottom: '0.5px solid var(--border)',
    }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, background: icon.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={16} color={icon.color} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--ink3)' }}>{sub}</div>
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--accent)' }}>{cal}</div>
    </div>
  )
}

const waterBtn = {
  flex: 1, padding: '5px 4px', fontSize: 11, fontWeight: 500,
  color: 'var(--blue)', background: 'transparent',
  border: '1px solid var(--blue)', borderRadius: 'var(--r-sm)',
}
