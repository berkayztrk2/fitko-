import { useMemo, useState } from 'react'
import { ChevronRight, Info, X, Check, Lightbulb } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { ScreenHeader, Card, SectionLabel, Button, Pill } from '../components/UI'
import { EXERCISES } from '../data/exercises'
import { PROGRAMS, PROGRAM_LIST, recommendedProgram } from '../data/workouts'
import MuscleMap from '../components/MuscleMap'
import ExerciseFigure from '../components/ExerciseFigure'

const DIFF_STYLE = {
  Zor: { bg: 'var(--red-soft)', color: 'var(--red)' },
  Orta: { bg: 'var(--amber-soft)', color: 'var(--amber)' },
  Kolay: { bg: 'var(--accent-soft)', color: 'var(--accent)' },
}

export default function Workout() {
  const { profile } = useUser()
  const recommended = profile ? recommendedProgram(profile.goal) : 'volume'
  const [programId, setProgramId] = useState(recommended)
  const [dayIdx, setDayIdx] = useState(0)
  const [detail, setDetail] = useState(null) // exercise id
  const [doneSets, setDoneSets] = useState({}) // { 'exId-setIdx': true }

  const program = PROGRAMS[programId]
  const day = program.days[Math.min(dayIdx, program.days.length - 1)]

  const toggleSet = (exId, i) => {
    const key = `${exId}-${i}`
    setDoneSets((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const detailEx = detail ? EXERCISES[detail] : null

  return (
    <div className="fade-in">
      <ScreenHeader
        overline={`${program.name} programı`}
        title={day.focus}
        right={<Pill bg="var(--accent-soft)" color="var(--accent)">{day.day}</Pill>}
      />

      <div style={{ padding: '0 16px' }}>
        {/* Program sekmeleri */}
        <div style={{ display: 'flex', gap: 6, background: 'var(--bg2)', borderRadius: 'var(--r-pill)', padding: 3, marginBottom: 12 }}>
          {PROGRAM_LIST.map((p) => {
            const active = p.id === programId
            return (
              <button key={p.id} onClick={() => { setProgramId(p.id); setDayIdx(0) }} style={{
                flex: 1, padding: '7px 6px', border: 'none', borderRadius: 'var(--r-pill)',
                fontSize: 12, fontWeight: 500, background: active ? 'var(--surface)' : 'transparent',
                color: active ? 'var(--ink)' : 'var(--ink3)', transition: 'all .18s',
              }}>{p.name}</button>
            )
          })}
        </div>

        {/* Gün seçici */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 12, paddingBottom: 2 }}>
          {program.days.map((d, i) => {
            const active = i === dayIdx
            return (
              <button key={i} onClick={() => setDayIdx(i)} style={{
                padding: '7px 14px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
                fontSize: 12, fontWeight: 500, flexShrink: 0,
                background: active ? 'var(--invert)' : 'var(--surface)',
                color: active ? 'var(--invert-fg)' : 'var(--ink2)',
                border: active ? 'none' : '1px solid var(--border)',
              }}>{d.day}</button>
            )
          })}
        </div>

        {/* Egzersiz listesi */}
        {day.exercises.map((item, idx) => {
          const ex = EXERCISES[item.ex]
          const ds = DIFF_STYLE[ex.difficulty]
          const completedCount = Array.from({ length: item.sets })
            .filter((_, i) => doneSets[`${ex.id}-${i}`]).length
          return (
            <Card key={idx} style={{ padding: 0, overflow: 'hidden' }}>
              <button onClick={() => setDetail(ex.id)} style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                padding: '13px 16px', background: 'transparent', border: 'none', textAlign: 'left',
              }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                  background: completedCount === item.sets ? 'var(--accent-soft)' : 'var(--bg2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 500,
                  color: completedCount === item.sets ? 'var(--accent)' : 'var(--ink3)',
                }}>
                  {completedCount === item.sets ? <Check size={15} /> : idx + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>{ex.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink3)' }}>
                    {item.sets}×{item.reps} · {completedCount}/{item.sets} set
                  </div>
                </div>
                <span style={{ padding: '3px 9px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 500, background: ds.bg, color: ds.color, marginRight: 4 }}>
                  {ex.difficulty}
                </span>
                <Info size={16} color="var(--ink3)" />
              </button>

              {/* Set takibi */}
              <div style={{ display: 'flex', gap: 6, padding: '0 16px 14px' }}>
                {Array.from({ length: item.sets }).map((_, i) => {
                  const done = doneSets[`${ex.id}-${i}`]
                  return (
                    <button key={i} onClick={() => toggleSet(ex.id, i)} style={{
                      flex: 1, padding: '8px 4px', borderRadius: 'var(--r-sm)',
                      background: done ? 'var(--invert)' : 'var(--surface2)',
                      border: 'none', transition: 'all .15s',
                    }}>
                      <div style={{ fontSize: 11, fontWeight: 500, color: done ? 'var(--invert-fg)' : 'var(--ink)' }}>S{i + 1}</div>
                      <div style={{ fontSize: 10, color: done ? 'var(--invert-fg)' : 'var(--ink3)', opacity: done ? .7 : 1, marginTop: 1 }}>{item.reps}</div>
                    </button>
                  )
                })}
              </div>
            </Card>
          )
        })}
      </div>

      {/* Hareket detay modalı */}
      {detailEx && <ExerciseModal ex={detailEx} onClose={() => setDetail(null)} />}
    </div>
  )
}

function ExerciseModal({ ex, onClose }) {
  const ds = DIFF_STYLE[ex.difficulty]
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,.55)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      maxWidth: 420, margin: '0 auto',
    }} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{
        background: 'var(--bg)', borderRadius: '24px 24px 0 0', width: '100%',
        padding: '18px 18px 28px', maxHeight: '88vh', overflowY: 'auto',
      }} className="fade-in">
        <div style={{ width: 36, height: 4, background: 'var(--inp-border)', borderRadius: 2, margin: '0 auto 16px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 18, fontWeight: 500, color: 'var(--ink)' }}>{ex.name}</div>
          <button onClick={onClose} aria-label="Kapat" style={{
            width: 32, height: 32, borderRadius: '50%', border: 'none', background: 'var(--bg2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <X size={15} color="var(--ink)" />
          </button>
        </div>

        {/* Animasyonlu figür */}
        <ExerciseFigure animation={ex.animation} />

        {/* Kas haritası */}
        <div style={{ marginTop: 14 }}>
          <SectionLabel>Aktif kaslar</SectionLabel>
          <MuscleMap exercise={ex} />
        </div>

        {/* Rozet */}
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', margin: '14px 0' }}>
          <span style={{ padding: '4px 10px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 500, background: ds.bg, color: ds.color }}>{ex.difficulty}</span>
          {ex.legend.slice(0, 3).map((l, i) => (
            <span key={i} style={{ padding: '4px 10px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 500, background: 'var(--bg2)', color: 'var(--ink2)' }}>{l.name}</span>
          ))}
        </div>

        {/* Adımlar */}
        <SectionLabel style={{ marginTop: 4 }}>Nasıl yapılır</SectionLabel>
        {ex.steps.map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '0.5px solid var(--border)' }}>
            <div style={{
              width: 22, height: 22, borderRadius: '50%', background: 'var(--accent)', color: '#fff',
              fontSize: 11, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1,
            }}>{i + 1}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{s.t}</div>
              <div style={{ fontSize: 12, color: 'var(--ink2)', marginTop: 2, lineHeight: 1.5 }}>{s.s}</div>
            </div>
          </div>
        ))}

        {/* İpuçları */}
        <div style={{ background: 'var(--accent-soft)', borderRadius: 'var(--r-md)', padding: '12px 14px', marginTop: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 500, color: 'var(--accent-strong)', marginBottom: 8 }}>
            <Lightbulb size={13} /> Önemli ipuçları
          </div>
          {ex.tips.map((t, i) => (
            <div key={i} style={{ fontSize: 12, color: 'var(--accent-strong)', lineHeight: 1.5, marginBottom: 5, display: 'flex', gap: 6 }}>
              <span>•</span><span>{t}</span>
            </div>
          ))}
        </div>

        <Button variant="primary" style={{ marginTop: 16 }} onClick={onClose}>
          <Check size={14} /> Anladım
        </Button>
      </div>
    </div>
  )
}
