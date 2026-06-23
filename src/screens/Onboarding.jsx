import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, ArrowLeft, Rocket, Armchair, Footprints,
  PersonStanding, Bike, Dumbbell, TrendingDown, Activity,
  TrendingUp, CircleCheck, Sparkles, Ruler, Weight, Calendar,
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

const TOTAL_STEPS = 7

export default function Onboarding() {
  const nav = useNavigate()
  const { completeOnboarding } = useUser()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    gender: 'male', heightCm: 175, weightKg: 72, age: 25,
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

  const progressPct = ((step - 1) / (TOTAL_STEPS - 1)) * 100

  return (
    <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div style={{ padding: '16px 20px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
        {step > 1 && (
          <button onClick={() => setStep(s => s - 1)} style={backBtnStyle}>
            <ArrowLeft size={20} />
          </button>
        )}
        <div style={{ flex: 1, height: 4, borderRadius: 2, background: 'var(--surface2)', overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 2,
            background: 'var(--accent)',
            width: `${progressPct}%`,
            transition: 'width .5s var(--ease-spring)',
          }} />
        </div>
        <ThemeToggle />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }} key={step}>
        {step === 1 && <StepGender form={form} set={set} onNext={() => setStep(2)} />}
        {step === 2 && <StepHeight form={form} set={set} onNext={() => setStep(3)} />}
        {step === 3 && <StepWeight form={form} set={set} onNext={() => setStep(4)} />}
        {step === 4 && <StepAge form={form} set={set} onNext={() => setStep(5)} />}
        {step === 5 && <StepActivity form={form} set={set} onNext={() => setStep(6)} />}
        {step === 6 && <StepGoal form={form} set={set} onNext={() => setStep(7)} />}
        {step === 7 && (
          <StepResult
            form={form} bmi={bmi} cat={cat} targetCal={targetCal}
            macros={macros} ideal={ideal} onFinish={finish}
          />
        )}
      </div>
    </div>
  )
}

/* ========== WHEEL PICKER ========== */

const ITEM_H = 52
const VISIBLE = 5
const WHEEL_H = ITEM_H * VISIBLE

function WheelPicker({ values, value, onChange, suffix = '', renderItem }) {
  const containerRef = useRef(null)
  const isDragging = useRef(false)
  const startY = useRef(0)
  const startScroll = useRef(0)
  const velocity = useRef(0)
  const lastY = useRef(0)
  const lastTime = useRef(0)
  const animFrame = useRef(null)
  const didInit = useRef(false)

  const idx = values.indexOf(value)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const target = idx * ITEM_H
    if (!didInit.current) {
      el.scrollTop = target
      didInit.current = true
    } else {
      el.scrollTo({ top: target, behavior: 'smooth' })
    }
  }, [idx])

  const snapTo = useCallback(() => {
    const el = containerRef.current
    if (!el) return
    const raw = Math.round(el.scrollTop / ITEM_H)
    const clamped = Math.max(0, Math.min(values.length - 1, raw))
    el.scrollTo({ top: clamped * ITEM_H, behavior: 'smooth' })
    onChange(values[clamped])
  }, [values, onChange])

  const handleScroll = useCallback(() => {
    const el = containerRef.current
    if (!el || isDragging.current) return
    if (animFrame.current) cancelAnimationFrame(animFrame.current)
    animFrame.current = requestAnimationFrame(() => {
      const raw = Math.round(el.scrollTop / ITEM_H)
      const clamped = Math.max(0, Math.min(values.length - 1, raw))
      if (values[clamped] !== value) {
        onChange(values[clamped])
      }
    })
  }, [values, value, onChange])

  const onPointerDown = (e) => {
    isDragging.current = true
    startY.current = e.clientY
    startScroll.current = containerRef.current.scrollTop
    lastY.current = e.clientY
    lastTime.current = Date.now()
    velocity.current = 0
    containerRef.current.style.scrollSnapType = 'none'
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    if (!isDragging.current) return
    const dy = startY.current - e.clientY
    containerRef.current.scrollTop = startScroll.current + dy
    const now = Date.now()
    const dt = now - lastTime.current
    if (dt > 0) velocity.current = (lastY.current - e.clientY) / dt
    lastY.current = e.clientY
    lastTime.current = now
  }

  const onPointerUp = () => {
    if (!isDragging.current) return
    isDragging.current = false
    containerRef.current.style.scrollSnapType = 'y mandatory'
    if (Math.abs(velocity.current) > 0.5) {
      const momentum = velocity.current * 120
      containerRef.current.scrollBy({ top: momentum, behavior: 'smooth' })
      setTimeout(snapTo, 300)
    } else {
      snapTo()
    }
  }

  const padCount = Math.floor(VISIBLE / 2)

  return (
    <div style={{ position: 'relative', height: WHEEL_H, overflow: 'hidden' }}>
      {/* Highlight band */}
      <div style={{
        position: 'absolute', top: ITEM_H * padCount, left: 0, right: 0,
        height: ITEM_H, borderRadius: 14,
        background: 'var(--accent)', opacity: 0.12,
        pointerEvents: 'none', zIndex: 1,
      }} />
      {/* Top/bottom fade */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: ITEM_H * 1.5,
        background: 'linear-gradient(to bottom, var(--bg), transparent)',
        pointerEvents: 'none', zIndex: 2,
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: ITEM_H * 1.5,
        background: 'linear-gradient(to top, var(--bg), transparent)',
        pointerEvents: 'none', zIndex: 2,
      }} />

      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onScroll={handleScroll}
        style={{
          height: WHEEL_H, overflowY: 'auto',
          scrollSnapType: 'y mandatory',
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-y',
          cursor: 'grab',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {/* Top padding */}
        <div style={{ height: ITEM_H * padCount }} />
        {values.map((v, i) => {
          const isActive = v === value
          const dist = Math.abs(i - idx)
          const opacity = dist === 0 ? 1 : dist === 1 ? 0.5 : 0.25
          const scale = dist === 0 ? 1 : dist === 1 ? 0.88 : 0.78
          return (
            <div key={v} style={{
              height: ITEM_H, display: 'flex', alignItems: 'center', justifyContent: 'center',
              scrollSnapAlign: 'start',
              opacity, transform: `scale(${scale})`,
              transition: 'opacity .2s, transform .2s var(--ease-spring)',
            }}
              onClick={() => onChange(v)}
            >
              {renderItem ? renderItem(v, isActive) : (
                <span style={{
                  fontSize: isActive ? 22 : 18,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? 'var(--ink)' : 'var(--ink3)',
                  transition: 'font-size .2s, color .2s',
                }}>
                  {v}{suffix && ` ${suffix}`}
                </span>
              )}
            </div>
          )
        })}
        {/* Bottom padding */}
        <div style={{ height: ITEM_H * padCount }} />
      </div>
    </div>
  )
}

/* ========== PICKER SCREEN WRAPPER ========== */

function PickerScreen({ icon: Icon, title, subtitle, bigValue, bigSuffix, infoTitle, infoDesc, children, onNext, btnLabel = 'Devam et' }) {
  return (
    <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 20px 24px' }}>
      {/* Title area */}
      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <h2 style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)', marginBottom: 6 }}>
          {title}
        </h2>
        {subtitle && <p style={{ fontSize: 14, color: 'var(--ink2)' }}>{subtitle}</p>}
      </div>

      {/* Info card */}
      {infoTitle && (
        <div className="scale-in" style={{
          background: 'var(--surface)', borderRadius: 'var(--r-lg)',
          padding: '14px 16px', marginBottom: 16,
          border: '1px solid var(--border)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Sparkles size={16} color="var(--accent)" />
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{infoTitle}</span>
          </div>
          <p style={{ fontSize: 12, color: 'var(--ink2)', lineHeight: 1.5 }}>{infoDesc}</p>
        </div>
      )}

      {/* Big value display */}
      {bigValue != null && (
        <div className="scale-in" style={{ textAlign: 'center', margin: '8px 0 12px' }}>
          <span style={{
            fontSize: 64, fontWeight: 700, color: 'var(--ink)',
            lineHeight: 1, letterSpacing: '-2px',
          }}>
            {bigValue}
          </span>
          {bigSuffix && (
            <span style={{ fontSize: 28, fontWeight: 500, color: 'var(--ink2)', marginLeft: 6 }}>
              {bigSuffix}
            </span>
          )}
        </div>
      )}

      {/* Picker or content area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {children}
      </div>

      {/* Continue button */}
      <Button variant="accent" onClick={onNext} style={{ width: '100%', marginTop: 16 }}>
        {btnLabel} <ArrowRight size={16} />
      </Button>
    </div>
  )
}

/* ========== STEP: GENDER ========== */

function StepGender({ form, set, onNext }) {
  return (
    <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 20px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 600, color: 'var(--ink)', marginBottom: 8 }}>
          Cinsiyetini seç
        </h2>
        <p style={{ fontSize: 14, color: 'var(--ink2)' }}>
          Kalori ve makro hesaplamalar için kullanılır
        </p>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
        {[
          { val: 'male', label: 'Erkek', emoji: '👨' },
          { val: 'female', label: 'Kadın', emoji: '👩' },
        ].map(({ val, label, emoji }) => {
          const active = form.gender === val
          return (
            <button key={val}
              className={`choice ${active ? 'is-active' : ''}`}
              onClick={() => set('gender', val)}
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                padding: '20px 22px', borderRadius: 'var(--r-lg)',
                background: active ? 'var(--accent-soft)' : 'var(--surface)',
                border: active ? '2px solid var(--accent)' : '1.5px solid var(--border)',
              }}
            >
              <span style={{ fontSize: 36 }}>{emoji}</span>
              <span style={{
                fontSize: 18, fontWeight: 600,
                color: active ? 'var(--accent)' : 'var(--ink)',
              }}>{label}</span>
              {active && <CircleCheck size={22} color="var(--accent)" style={{ marginLeft: 'auto' }} />}
            </button>
          )
        })}
      </div>

      <Button variant="accent" onClick={onNext} style={{ width: '100%', marginTop: 16 }}>
        Devam et <ArrowRight size={16} />
      </Button>
    </div>
  )
}

/* ========== STEP: HEIGHT ========== */

const HEIGHTS = Array.from({ length: 131 }, (_, i) => 120 + i) // 120-250

function StepHeight({ form, set, onNext }) {
  return (
    <PickerScreen
      icon={Ruler}
      title="Boyun kaç cm?"
      subtitle="Boy bilgin BKİ hesaplaması için kullanılır"
      bigValue={form.heightCm}
      bigSuffix="cm"
      infoTitle="Neden boyunu istiyoruz?"
      infoDesc="Boyun, vücut kütle indeksin (BKİ) ve ideal kilo aralığını belirlemek için gereklidir."
      onNext={onNext}
    >
      <WheelPicker
        values={HEIGHTS}
        value={form.heightCm}
        onChange={(v) => set('heightCm', v)}
        suffix="cm"
      />
    </PickerScreen>
  )
}

/* ========== STEP: WEIGHT ========== */

const WEIGHTS = Array.from({ length: 171 }, (_, i) => 30 + i) // 30-200

function StepWeight({ form, set, onNext }) {
  return (
    <PickerScreen
      icon={Weight}
      title="Kilonuz kaç?"
      subtitle="Günlük kalori hedefini belirlemek için kullanılır"
      bigValue={form.weightKg}
      bigSuffix="kg"
      infoTitle="AI destekli kilo takibi"
      infoDesc="Kilonuzu takip ederek TDEE (toplam günlük enerji harcaması) hesaplanır ve programınız buna göre kişiselleştirilir."
      onNext={onNext}
    >
      <WheelPicker
        values={WEIGHTS}
        value={form.weightKg}
        onChange={(v) => set('weightKg', v)}
        suffix="kg"
      />
    </PickerScreen>
  )
}

/* ========== STEP: AGE ========== */

const AGES = Array.from({ length: 83 }, (_, i) => 13 + i) // 13-95

function StepAge({ form, set, onNext }) {
  return (
    <PickerScreen
      icon={Calendar}
      title="Kaç yaşındasın?"
      subtitle="Metabolizma hızı yaşa göre değişir"
      bigValue={form.age}
      bigSuffix="yaş"
      infoTitle="Yaş neden önemli?"
      infoDesc="Bazal metabolizma hızın (BMR) yaşla birlikte değişir. Doğru kalori hedefi için yaşını bilmemiz gerekir."
      onNext={onNext}
    >
      <WheelPicker
        values={AGES}
        value={form.age}
        onChange={(v) => set('age', v)}
        suffix="yaş"
      />
    </PickerScreen>
  )
}

/* ========== STEP: ACTIVITY ========== */

function StepActivity({ form, set, onNext }) {
  return (
    <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 20px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)', marginBottom: 6 }}>
          Aktivite seviyeni seç
        </h2>
        <p style={{ fontSize: 14, color: 'var(--ink2)' }}>
          Günlük enerji ihtiyacını hesaplamak için kullanılır
        </p>
      </div>

      <div className="stagger" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center' }}>
        {Object.entries(ACTIVITY).map(([key, a]) => {
          const Icon = ACT_ICONS[key]
          const active = form.activity === key
          return (
            <button key={key}
              className={`choice ${active ? 'is-active' : ''}`}
              onClick={() => set('activity', key)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 16px', borderRadius: 'var(--r-lg)',
                background: active ? 'var(--accent-soft)' : 'var(--surface)',
                border: active ? '2px solid var(--accent)' : '1.5px solid var(--border)',
                textAlign: 'left',
              }}
            >
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: active ? 'var(--accent)' : 'var(--ink)' }}>{a.label}</div>
                <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2 }}>{a.desc}</div>
              </div>
              <Icon size={20} color={active ? 'var(--accent)' : 'var(--ink3)'} />
            </button>
          )
        })}
      </div>

      <Button variant="accent" onClick={onNext} style={{ width: '100%', marginTop: 16 }}>
        Devam et <ArrowRight size={16} />
      </Button>
    </div>
  )
}

/* ========== STEP: GOAL ========== */

function StepGoal({ form, set, onNext }) {
  return (
    <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 20px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)', marginBottom: 6 }}>
          Hedefiniz nedir?
        </h2>
        <p style={{ fontSize: 14, color: 'var(--ink2)' }}>
          Plan, kalori ve makro dağılımını buna göre hesaplayacak
        </p>
      </div>

      <div className="stagger" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, justifyContent: 'center' }}>
        {Object.entries(GOALS).map(([key, g]) => {
          const Icon = GOAL_ICONS[key]
          const active = form.goal === key
          return (
            <button key={key}
              className={`choice ${active ? 'is-active' : ''}`}
              onClick={() => set('goal', key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '16px 18px', borderRadius: 'var(--r-lg)',
                background: active ? 'var(--accent-soft)' : 'var(--surface)',
                border: active ? '2px solid var(--accent)' : '1.5px solid var(--border)',
                textAlign: 'left',
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                background: g.soft, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={22} color={g.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: active ? 'var(--accent)' : 'var(--ink)' }}>{g.label}</div>
                <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2 }}>{g.desc}</div>
              </div>
              {active && <CircleCheck size={22} color="var(--accent)" />}
            </button>
          )
        })}
      </div>

      <Button variant="accent" style={{ width: '100%', marginTop: 16, opacity: form.goal ? 1 : 0.4 }}
        disabled={!form.goal} onClick={onNext}>
        Sonuçlarımı gör <ArrowRight size={16} />
      </Button>
    </div>
  )
}

/* ========== STEP: RESULT ========== */

function StepResult({ form, bmi, cat, targetCal, macros, ideal, onFinish }) {
  const goal = GOALS[form.goal]
  const cal = targetCal.toLocaleString('tr-TR')
  const notes = {
    lose: 'Günlük 500 kal açığı → haftada ~0.5 kg sağlıklı kayıp',
    maintain: 'Mevcut kilonu korumak için denge noktası',
    muscle: 'Kas yapımı için kontrollü +200 kal fazla',
    gain: 'Kilo artışı için +400 kal fazla',
  }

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
    <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 20px 24px', overflowY: 'auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent)', letterSpacing: '.5px', textTransform: 'uppercase', marginBottom: 6 }}>Sonuçların hazır</div>
        <h2 style={{ fontSize: 22, fontWeight: 600, color: 'var(--ink)' }}>{goal.label} planın hazır</h2>
      </div>

      {/* BKİ */}
      <div className="scale-in" style={resultCard}>
        <div style={rcTitle}>Boy Kilo İndeksi (BKİ)</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
          <div className="tick" style={{ fontSize: 32, fontWeight: 600, color: cat.color }}>{bmi.toFixed(1)}</div>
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
      <div className="scale-in" style={{ ...resultCard, animationDelay: '.08s' }}>
        <div style={rcTitle}>Günlük kalori hedefin</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
          <div className="tick" style={{ fontSize: 32, fontWeight: 600, color: 'var(--accent)' }}>{cal}</div>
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
              <div style={{ height: 6, background: 'var(--surface2)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{
                  height: 6, borderRadius: 3, background: m.color,
                  width: `${p}%`, transformOrigin: 'left center',
                  animation: 'barGrow .9s var(--ease-out) both',
                  animationDelay: `${.15 + macroData.indexOf(m) * .12}s`,
                }} />
              </div>
            </div>
          )
        })}
      </div>

      <Button variant="accent" style={{ marginTop: 4, width: '100%' }} onClick={onFinish}>
        <Rocket size={16} /> Uygulamaya başla
      </Button>
    </div>
  )
}

/* ========== SHARED STYLES ========== */

const backBtnStyle = {
  background: 'none', border: 'none', color: 'var(--ink2)',
  padding: 4, display: 'flex', alignItems: 'center',
  borderRadius: 8, flexShrink: 0,
}
const resultCard = {
  border: '1px solid var(--border)', borderRadius: 'var(--r-lg)',
  background: 'var(--surface)', padding: 16, marginBottom: 12,
}
const rcTitle = {
  fontSize: 11, fontWeight: 600, color: 'var(--ink3)', marginBottom: 10,
  textTransform: 'uppercase', letterSpacing: '.4px',
}
