import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, ArrowLeft, Rocket, Armchair, Footprints,
  PersonStanding, Bike, Dumbbell, TrendingDown, Activity,
  TrendingUp, CircleCheck, Check,
} from 'lucide-react'
import { useUser } from '../context/UserContext'
import { ThemeToggle, Button } from '../components/UI'
import {
  calcBMI, bmiCategory, calcBMR, calcTDEE, targetCalories,
  calcMacros, idealWeightRange, ACTIVITY, GOALS,
} from '../lib/calc'

const ACT_ICONS = {
  sedentary: Armchair, light: Footprints, moderate: PersonStanding,
  active: Bike, athlete: Dumbbell,
}
const GOAL_ICONS = {
  lose: TrendingDown, maintain: Activity, muscle: Dumbbell, gain: TrendingUp,
}

export default function Onboarding() {
  const nav = useNavigate()
  const { completeOnboarding } = useUser()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    gender: 'male', heightCm: 175, weightKg: 72, age: 28,
    activity: 'moderate', goal: null,
  })

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const bmi = calcBMI(form.heightCm, form.weightKg)
  const cat = bmiCategory(bmi)
  const bmr = calcBMR(form)
  const tdee = calcTDEE(bmr, form.activity)
  const targetCal = form.goal ? targetCalories(tdee, form.goal) : tdee
  const macros = form.goal ? calcMacros(targetCal, form.weightKg, form.goal) : null
  const ideal = idealWeightRange(form.heightCm)

  const finish = () => {
    completeOnboarding({ ...form, goalLabel: GOALS[form.goal].label })
    nav('/')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingBottom: 24 }}>
      {/* Üst bar: ilerleme + tema */}
      <div style={{ padding: '18px 20px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', gap: 6, flex: 1 }}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: n <= step ? 'var(--accent)' : 'var(--border)',
              transition: 'background .3s',
            }} />
          ))}
        </div>
        <ThemeToggle />
      </div>

      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }} className="fade-in" key={step}>
        {step === 1 && <StepBasics form={form} set={set} onNext={() => setStep(2)} />}
        {step === 2 && <StepActivity form={form} set={set} onBack={() => setStep(1)} onNext={() => setStep(3)} />}
        {step === 3 && <StepGoal form={form} set={set} onBack={() => setStep(2)} onNext={() => setStep(4)} />}
        {step === 4 && (
          <StepResult
            form={form} bmi={bmi} cat={cat} targetCal={targetCal}
            macros={macros} ideal={ideal} onBack={() => setStep(3)} onFinish={finish}
          />
        )}
      </div>
    </div>
  )
}

const lbl = { display: 'block', fontSize: 13, color: 'var(--ink2)', fontWeight: 500, marginBottom: 6 }
const inp = {
  width: '100%', padding: '11px 14px', border: '1.5px solid var(--inp-border)',
  borderRadius: 'var(--r-md)', background: 'var(--inp-bg)', color: 'var(--ink)',
  fontSize: 15, outline: 'none',
}
const h2 = { fontSize: 22, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.3, marginBottom: 6 }
const sub = { fontSize: 14, color: 'var(--ink2)', marginBottom: 24, lineHeight: 1.5 }

function StepBasics({ form, set, onNext }) {
  return (
    <>
      <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--accent)', letterSpacing: '.5px', textTransform: 'uppercase', marginBottom: 8 }}>Adım 1 / 4</div>
      <h2 style={h2}>Sana özel plan<br />oluşturalım</h2>
      <p style={sub}>Boy, kilo ve yaşını gir. Kayıt gerekmez, saniyeler içinde sonuç.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
        {[['male', 'Erkek'], ['female', 'Kadın']].map(([val, label]) => {
          const active = form.gender === val
          return (
            <button key={val} onClick={() => set('gender', val)} style={{
              padding: 14, borderRadius: 'var(--r-lg)', background: active ? 'var(--accent-soft)' : 'var(--surface)',
              border: active ? '2px solid var(--accent)' : '1.5px solid var(--inp-border)',
              textAlign: 'center', transition: 'all .2s',
            }}>
              <PersonStanding size={26} color={active ? 'var(--accent)' : 'var(--ink2)'} />
              <div style={{ fontSize: 13, fontWeight: 500, marginTop: 6, color: active ? 'var(--accent)' : 'var(--ink2)' }}>{label}</div>
            </button>
          )
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
        <div>
          <label style={lbl}>Boy (cm)</label>
          <input style={inp} type="number" value={form.heightCm}
            onChange={(e) => set('heightCm', +e.target.value)} min={140} max={220} />
        </div>
        <div>
          <label style={lbl}>Kilo (kg)</label>
          <input style={inp} type="number" value={form.weightKg}
            onChange={(e) => set('weightKg', +e.target.value)} min={40} max={200} />
        </div>
      </div>
      <div style={{ marginBottom: 'auto' }}>
        <label style={lbl}>Yaş</label>
        <input style={{ ...inp, maxWidth: '50%' }} type="number" value={form.age}
          onChange={(e) => set('age', +e.target.value)} min={15} max={90} />
      </div>

      <Button variant="accent" style={{ marginTop: 24 }} onClick={onNext}>
        Devam et <ArrowRight size={16} />
      </Button>
    </>
  )
}

function StepActivity({ form, set, onBack, onNext }) {
  return (
    <>
      <button onClick={onBack} style={backBtn}><ArrowLeft size={15} /> Geri</button>
      <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--accent)', letterSpacing: '.5px', textTransform: 'uppercase', marginBottom: 8 }}>Adım 2 / 4</div>
      <h2 style={h2}>Aktivite seviyeni<br />seç</h2>
      <p style={sub}>Bu bilgi günlük enerji ihtiyacını hesaplamak için kullanılır.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {Object.entries(ACTIVITY).map(([key, a]) => {
          const Icon = ACT_ICONS[key]
          const active = form.activity === key
          return (
            <button key={key} onClick={() => set('activity', key)} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 14px', borderRadius: 'var(--r-md)',
              background: active ? 'var(--accent-soft)' : 'var(--surface)',
              border: active ? '2px solid var(--accent)' : '1.5px solid var(--inp-border)',
              transition: 'all .2s', textAlign: 'left',
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: active ? 'var(--accent)' : 'var(--ink)' }}>{a.label}</div>
                <div style={{ fontSize: 11, color: 'var(--ink3)' }}>{a.desc}</div>
              </div>
              <Icon size={18} color={active ? 'var(--accent)' : 'var(--ink3)'} />
            </button>
          )
        })}
      </div>

      <Button variant="accent" style={{ marginTop: 24 }} onClick={onNext}>
        Devam et <ArrowRight size={16} />
      </Button>
    </>
  )
}

function StepGoal({ form, set, onBack, onNext }) {
  return (
    <>
      <button onClick={onBack} style={backBtn}><ArrowLeft size={15} /> Geri</button>
      <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--accent)', letterSpacing: '.5px', textTransform: 'uppercase', marginBottom: 8 }}>Adım 3 / 4</div>
      <h2 style={h2}>Hedefiniz nedir?</h2>
      <p style={sub}>Plan, kalori ve makro dağılımını buna göre hesaplayacak.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {Object.entries(GOALS).map(([key, g]) => {
          const Icon = GOAL_ICONS[key]
          const active = form.goal === key
          return (
            <button key={key} onClick={() => set('goal', key)} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 16px', borderRadius: 'var(--r-lg)',
              background: active ? 'var(--accent-soft)' : 'var(--surface)',
              border: active ? '2px solid var(--accent)' : '1.5px solid var(--inp-border)',
              transition: 'all .2s', textAlign: 'left',
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                background: g.soft, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={22} color={g.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500, color: active ? 'var(--accent)' : 'var(--ink)' }}>{g.label}</div>
                <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2 }}>{g.desc}</div>
              </div>
              {active && <CircleCheck size={20} color="var(--accent)" />}
            </button>
          )
        })}
      </div>

      <Button variant="accent" style={{ marginTop: 24, opacity: form.goal ? 1 : .4 }}
        disabled={!form.goal} onClick={onNext}>
        Sonuçlarımı gör <ArrowRight size={16} />
      </Button>
    </>
  )
}

function StepResult({ form, bmi, cat, targetCal, macros, ideal, onBack, onFinish }) {
  const goal = GOALS[form.goal]
  const cal = targetCal.toLocaleString('tr-TR')
  const notes = {
    lose: 'Günlük 500 kal açığı → haftada ~0.5 kg sağlıklı kayıp',
    maintain: 'Mevcut kilonu korumak için denge noktası',
    muscle: 'Kas yapımı için kontrollü +200 kal fazla',
    gain: 'Kilo artışı için +400 kal fazla',
  }

  // BKİ göstergesi konumu
  let pct
  if (bmi < 18.5) pct = Math.max(2, (bmi / 18.5) * 22)
  else if (bmi < 25) pct = 22 + ((bmi - 18.5) / 6.5) * 27
  else if (bmi < 30) pct = 49 + ((bmi - 25) / 5) * 24
  else pct = Math.min(96, 73 + ((bmi - 30) / 10) * 20)

  const macroData = [
    { label: 'Protein', val: macros.protein, color: 'var(--blue)' },
    { label: 'Karbonhidrat', val: macros.carbs, color: 'var(--amber)' },
    { label: 'Yağ', val: macros.fat, color: 'var(--red)' },
  ]
  const totalMacroCal = macros.protein * 4 + macros.carbs * 4 + macros.fat * 9

  return (
    <>
      <button onClick={onBack} style={backBtn}><ArrowLeft size={15} /> Geri</button>
      <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--accent)', letterSpacing: '.5px', textTransform: 'uppercase', marginBottom: 8 }}>Sonuçların hazır</div>
      <h2 style={h2}>{goal.label} planın hazır</h2>
      <p style={{ ...sub, marginBottom: 16 }}>Sana özel hesaplamalar aşağıda.</p>

      {/* BKİ */}
      <div style={resultCard}>
        <div style={rcTitle}>Boy Kilo İndeksi (BKİ)</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
          <div style={{ fontSize: 32, fontWeight: 500, color: cat.color }}>{bmi.toFixed(1)}</div>
          <div style={{ paddingBottom: 6 }}>
            <span style={{ padding: '4px 12px', borderRadius: 'var(--r-pill)', fontSize: 12, fontWeight: 500, background: cat.color + '22', color: cat.color }}>{cat.label}</span>
          </div>
        </div>
        <div style={{
          position: 'relative', height: 14, borderRadius: 7, margin: '14px 0 6px',
          overflow: 'hidden', display: 'flex',
        }}>
          <div style={{ flex: 1, background: '#B5D4F4' }} />
          <div style={{ flex: 1, background: '#C0DD97' }} />
          <div style={{ flex: 1, background: '#FAC775' }} />
          <div style={{ flex: 1, background: '#F09595' }} />
          <div style={{
            position: 'absolute', top: -3, bottom: -3, left: `${pct}%`,
            width: 3, background: 'var(--ink)', transform: 'translateX(-50%)',
            transition: 'left .8s cubic-bezier(.34,1.56,.64,1)',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--ink3)' }}>
          <span>Zayıf</span><span>Normal</span><span>Fazla</span><span>Obez</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink2)', marginTop: 8 }}>
          {form.heightCm}cm için ideal aralık: {ideal.min} – {ideal.max} kg
        </div>
      </div>

      {/* Kalori */}
      <div style={resultCard}>
        <div style={rcTitle}>Günlük kalori hedefin</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
          <div style={{ fontSize: 32, fontWeight: 500, color: 'var(--accent)' }}>{cal}</div>
          <span style={{ fontSize: 14, color: 'var(--ink2)' }}>kal / gün</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink2)', marginBottom: 14 }}>{notes[form.goal]}</div>
        <div style={{ height: '0.5px', background: 'var(--border)', marginBottom: 12 }} />
        {macroData.map((m) => {
          const calForMacro = m.label === 'Yağ' ? m.val * 9 : m.val * 4
          const p = Math.round((calForMacro / totalMacroCal) * 100)
          return (
            <div key={m.label} style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: m.color, fontWeight: 500 }}>{m.label}</span>
                <span style={{ fontWeight: 500 }}>{m.val}g · %{p}</span>
              </div>
              <div style={{ height: 6, background: 'var(--surface2)', borderRadius: 3 }}>
                <div style={{ height: 6, borderRadius: 3, background: m.color, width: `${p}%`, transition: 'width .8s ease' }} />
              </div>
            </div>
          )
        })}
      </div>

      <Button variant="accent" style={{ marginTop: 4 }} onClick={onFinish}>
        <Rocket size={16} /> Uygulamaya başla
      </Button>
    </>
  )
}

const backBtn = {
  background: 'none', border: 'none', color: 'var(--ink2)', fontSize: 13,
  padding: '0 0 10px', display: 'flex', alignItems: 'center', gap: 4,
}
const resultCard = {
  border: '1px solid var(--border)', borderRadius: 'var(--r-lg)',
  background: 'var(--surface)', padding: 16, marginBottom: 12,
}
const rcTitle = {
  fontSize: 11, fontWeight: 500, color: 'var(--ink3)', marginBottom: 10,
  textTransform: 'uppercase', letterSpacing: '.4px',
}
