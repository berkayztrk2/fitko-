import { useState, useMemo } from 'react'
import { X, ChevronLeft, ChevronRight, Dumbbell, Flame, TrendingUp, Calendar } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { EXERCISES } from '../data/exercises'

const DAYS_TR = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']
const MONTHS_TR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']

function getWeekDates(offset = 0) {
  const now = new Date()
  const day = now.getDay()
  const monday = new Date(now)
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1) + offset * 7)
  const dates = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    dates.push(d.toISOString().slice(0, 10))
  }
  return dates
}

function getMonthWeeks(offset = 0) {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + offset
  const first = new Date(year, month, 1)
  const last = new Date(year, month + 1, 0)
  const weeks = []
  let cur = new Date(first)
  const dayOfWeek = cur.getDay()
  cur.setDate(cur.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1))
  while (cur <= last || weeks.length < 4) {
    const weekDates = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(cur)
      d.setDate(cur.getDate() + i)
      weekDates.push(d.toISOString().slice(0, 10))
    }
    weeks.push(weekDates)
    cur.setDate(cur.getDate() + 7)
    if (weeks.length >= 6) break
  }
  return { weeks, month: first.getMonth(), year: first.getFullYear() }
}

function aggregateDay(workoutLog, dateKey) {
  let volume = 0
  let sets = 0
  let exercises = 0
  const exDetails = []

  for (const [exId, sessions] of Object.entries(workoutLog)) {
    const session = sessions.find(s => s.date === dateKey)
    if (session && session.sets.length > 0) {
      exercises++
      let exVol = 0
      for (const s of session.sets) {
        const w = s.weight || 0
        const r = s.reps || 0
        volume += w * r
        exVol += w * r
        sets++
      }
      const ex = EXERCISES[exId]
      exDetails.push({
        name: ex?.name || exId,
        sets: session.sets.length,
        volume: exVol,
        bestWeight: Math.max(...session.sets.map(s => s.weight || 0)),
      })
    }
  }
  return { volume, sets, exercises, details: exDetails }
}

export function WeeklyChart({ onDayTap }) {
  const { workoutLog } = useUser()
  const [weekOffset, setWeekOffset] = useState(0)
  const dates = useMemo(() => getWeekDates(weekOffset), [weekOffset])

  const data = useMemo(() => {
    return dates.map(d => ({ date: d, ...aggregateDay(workoutLog, d) }))
  }, [dates, workoutLog])

  const maxVol = Math.max(...data.map(d => d.volume), 1)
  const totalVol = data.reduce((s, d) => s + d.volume, 0)
  const totalSets = data.reduce((s, d) => s + d.sets, 0)
  const daysWorked = data.filter(d => d.sets > 0).length

  const weekLabel = (() => {
    if (weekOffset === 0) return 'Bu hafta'
    if (weekOffset === -1) return 'Geçen hafta'
    const d0 = new Date(dates[0])
    const d6 = new Date(dates[6])
    return `${d0.getDate()} ${MONTHS_TR[d0.getMonth()]} – ${d6.getDate()} ${MONTHS_TR[d6.getMonth()]}`
  })()

  return (
    <div>
      {/* Navigation */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <button onClick={() => setWeekOffset(w => w - 1)} className="btn" style={navBtn}>
          <ChevronLeft size={16} color="var(--ink2)" />
        </button>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{weekLabel}</span>
        <button onClick={() => setWeekOffset(w => Math.min(w + 1, 0))} className="btn"
          style={{ ...navBtn, opacity: weekOffset >= 0 ? 0.3 : 1 }} disabled={weekOffset >= 0}>
          <ChevronRight size={16} color="var(--ink2)" />
        </button>
      </div>

      {/* Summary pills */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <StatPill icon={<Calendar size={12} />} value={`${daysWorked}/7`} label="gün" color="var(--accent)" />
        <StatPill icon={<Dumbbell size={12} />} value={totalSets} label="set" color="var(--blue)" />
        <StatPill icon={<Flame size={12} />} value={formatVol(totalVol)} label="kg" color="var(--amber)" />
      </div>

      {/* Bar chart */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 120, marginBottom: 6 }}>
        {data.map((d, i) => {
          const h = d.volume > 0 ? Math.max(12, (d.volume / maxVol) * 100) : 4
          const isToday = d.date === new Date().toISOString().slice(0, 10)
          const hasData = d.sets > 0
          return (
            <div key={d.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}
              onClick={() => hasData && onDayTap?.(d)}>
              {hasData && (
                <div style={{ fontSize: 9, color: 'var(--ink3)', marginBottom: 4, fontWeight: 500 }}>
                  {formatVol(d.volume)}
                </div>
              )}
              <div style={{
                width: '100%', maxWidth: 36, height: `${h}%`, minHeight: 4,
                borderRadius: 6,
                background: hasData
                  ? isToday ? 'linear-gradient(180deg, #43e97b, var(--accent))' : 'var(--accent)'
                  : 'var(--surface2)',
                opacity: hasData ? 1 : 0.5,
                transition: 'height .4s var(--ease-out)',
                cursor: hasData ? 'pointer' : 'default',
              }} />
            </div>
          )
        })}
      </div>

      {/* Day labels */}
      <div style={{ display: 'flex', gap: 6 }}>
        {dates.map((d, i) => {
          const isToday = d === new Date().toISOString().slice(0, 10)
          return (
            <div key={d} style={{
              flex: 1, textAlign: 'center', fontSize: 11, fontWeight: isToday ? 600 : 400,
              color: isToday ? 'var(--accent)' : 'var(--ink3)',
            }}>
              {DAYS_TR[i]}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function MonthlyChart({ onWeekTap }) {
  const { workoutLog } = useUser()
  const [monthOffset, setMonthOffset] = useState(0)

  const { weeks, month, year } = useMemo(() => getMonthWeeks(monthOffset), [monthOffset])

  const weekData = useMemo(() => {
    return weeks.map(weekDates => {
      let volume = 0, sets = 0, days = 0
      for (const d of weekDates) {
        const agg = aggregateDay(workoutLog, d)
        volume += agg.volume
        sets += agg.sets
        if (agg.sets > 0) days++
      }
      return { dates: weekDates, volume, sets, days }
    })
  }, [weeks, workoutLog])

  const maxVol = Math.max(...weekData.map(w => w.volume), 1)
  const totalVol = weekData.reduce((s, w) => s + w.volume, 0)
  const totalDays = weekData.reduce((s, w) => s + w.days, 0)

  const monthLabel = monthOffset === 0 ? 'Bu ay' :
    monthOffset === -1 ? 'Geçen ay' :
    `${MONTHS_TR[month]} ${year}`

  return (
    <div>
      {/* Navigation */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <button onClick={() => setMonthOffset(m => m - 1)} className="btn" style={navBtn}>
          <ChevronLeft size={16} color="var(--ink2)" />
        </button>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)' }}>{monthLabel}</span>
        <button onClick={() => setMonthOffset(m => Math.min(m + 1, 0))} className="btn"
          style={{ ...navBtn, opacity: monthOffset >= 0 ? 0.3 : 1 }} disabled={monthOffset >= 0}>
          <ChevronRight size={16} color="var(--ink2)" />
        </button>
      </div>

      {/* Summary */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <StatPill icon={<Calendar size={12} />} value={totalDays} label="gün" color="var(--accent)" />
        <StatPill icon={<TrendingUp size={12} />} value={formatVol(totalVol)} label="toplam kg" color="var(--blue)" />
      </div>

      {/* Bar chart */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 110, marginBottom: 6 }}>
        {weekData.map((w, i) => {
          const h = w.volume > 0 ? Math.max(12, (w.volume / maxVol) * 100) : 4
          const hasData = w.sets > 0
          return (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}
              onClick={() => hasData && onWeekTap?.(w)}>
              {hasData && (
                <div style={{ fontSize: 9, color: 'var(--ink3)', marginBottom: 4, fontWeight: 500 }}>
                  {formatVol(w.volume)}
                </div>
              )}
              <div style={{
                width: '100%', maxWidth: 52, height: `${h}%`, minHeight: 4,
                borderRadius: 8,
                background: hasData
                  ? `linear-gradient(180deg, #4facfe, var(--blue))`
                  : 'var(--surface2)',
                opacity: hasData ? 1 : 0.5,
                transition: 'height .4s var(--ease-out)',
                cursor: hasData ? 'pointer' : 'default',
              }} />
            </div>
          )
        })}
      </div>

      {/* Week labels */}
      <div style={{ display: 'flex', gap: 8 }}>
        {weekData.map((w, i) => {
          const d0 = new Date(w.dates[0])
          const d6 = new Date(w.dates[6])
          return (
            <div key={i} style={{ flex: 1, textAlign: 'center', fontSize: 10, color: 'var(--ink3)' }}>
              {d0.getDate()}-{d6.getDate()}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function DayDetailSheet({ data, onClose }) {
  if (!data) return null
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
    }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0,0,0,.45)', backdropFilter: 'blur(4px)',
      }} />
      <div className="slide-up" style={{
        position: 'relative', width: '100%', maxWidth: 420,
        background: 'var(--surface)', borderRadius: '22px 22px 0 0',
        padding: '20px 18px 32px', maxHeight: '70vh', overflowY: 'auto',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--ink3)', fontWeight: 500 }}>
              {formatDateTR(data.date)}
            </div>
            <div style={{ fontSize: 18, fontWeight: 500, color: 'var(--ink)', marginTop: 2 }}>
              Antrenman detayı
            </div>
          </div>
          <button onClick={onClose} className="btn" style={{
            width: 32, height: 32, borderRadius: '50%', background: 'var(--bg2)',
            border: '1px solid var(--border)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', padding: 0,
          }}>
            <X size={16} color="var(--ink2)" />
          </button>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'flex', gap: 8, marginBottom: 18,
        }}>
          <MiniStat label="Egzersiz" value={data.exercises} color="var(--accent)" />
          <MiniStat label="Set" value={data.sets} color="var(--blue)" />
          <MiniStat label="Toplam" value={`${formatVol(data.volume)} kg`} color="var(--amber)" />
        </div>

        {/* Exercise list */}
        {data.details.map((ex, i) => (
          <div key={i} style={{
            padding: '12px 14px', background: 'var(--bg)', borderRadius: 'var(--r-md)',
            marginBottom: 8, border: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>{ex.name}</div>
              <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 500 }}>
                {ex.sets} set
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 6, fontSize: 12, color: 'var(--ink2)' }}>
              <span>Hacim: {formatVol(ex.volume)} kg</span>
              <span>Max: {ex.bestWeight} kg</span>
            </div>
          </div>
        ))}

        {data.details.length === 0 && (
          <div style={{ textAlign: 'center', padding: 24, color: 'var(--ink3)', fontSize: 13 }}>
            Bu gün için kayıt yok
          </div>
        )}
      </div>
    </div>
  )
}

export function WeekDetailSheet({ data, onClose }) {
  const { workoutLog } = useUser()
  if (!data) return null

  const dailyBreakdown = data.dates.map(d => ({
    date: d,
    ...aggregateDay(workoutLog, d),
  })).filter(d => d.sets > 0)

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
    }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0,0,0,.45)', backdropFilter: 'blur(4px)',
      }} />
      <div className="slide-up" style={{
        position: 'relative', width: '100%', maxWidth: 420,
        background: 'var(--surface)', borderRadius: '22px 22px 0 0',
        padding: '20px 18px 32px', maxHeight: '70vh', overflowY: 'auto',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--ink3)', fontWeight: 500 }}>
              {formatDateTR(data.dates[0])} – {formatDateTR(data.dates[6])}
            </div>
            <div style={{ fontSize: 18, fontWeight: 500, color: 'var(--ink)', marginTop: 2 }}>
              Haftalık özet
            </div>
          </div>
          <button onClick={onClose} className="btn" style={{
            width: 32, height: 32, borderRadius: '50%', background: 'var(--bg2)',
            border: '1px solid var(--border)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', padding: 0,
          }}>
            <X size={16} color="var(--ink2)" />
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          <MiniStat label="Gün" value={`${data.days}/7`} color="var(--accent)" />
          <MiniStat label="Set" value={data.sets} color="var(--blue)" />
          <MiniStat label="Hacim" value={`${formatVol(data.volume)} kg`} color="var(--amber)" />
        </div>

        {dailyBreakdown.map((d, i) => (
          <div key={i} style={{
            padding: '12px 14px', background: 'var(--bg)', borderRadius: 'var(--r-md)',
            marginBottom: 8, border: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>
                {formatDateTR(d.date)}
              </div>
              <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 500 }}>
                {d.exercises} egzersiz
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 6, fontSize: 12, color: 'var(--ink2)' }}>
              <span>{d.sets} set</span>
              <span>{formatVol(d.volume)} kg hacim</span>
            </div>
          </div>
        ))}

        {dailyBreakdown.length === 0 && (
          <div style={{ textAlign: 'center', padding: 24, color: 'var(--ink3)', fontSize: 13 }}>
            Bu hafta kayıt yok
          </div>
        )}
      </div>
    </div>
  )
}

function StatPill({ icon, value, label, color }) {
  return (
    <div style={{
      flex: 1, display: 'flex', alignItems: 'center', gap: 6,
      padding: '8px 10px', borderRadius: 'var(--r-md)',
      background: 'var(--bg)', border: '1px solid var(--border)',
    }}>
      <div style={{ color, flexShrink: 0 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)', lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 10, color: 'var(--ink3)' }}>{label}</div>
      </div>
    </div>
  )
}

function MiniStat({ label, value, color }) {
  return (
    <div style={{
      flex: 1, textAlign: 'center', padding: '10px 6px',
      background: 'var(--bg)', borderRadius: 'var(--r-md)',
      border: '1px solid var(--border)',
    }}>
      <div style={{ fontSize: 16, fontWeight: 600, color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 10, color: 'var(--ink3)', marginTop: 4 }}>{label}</div>
    </div>
  )
}

function formatVol(v) {
  if (v >= 1000) return `${(v / 1000).toFixed(1)}k`
  return String(v)
}

function formatDateTR(dateStr) {
  const d = new Date(dateStr)
  return `${d.getDate()} ${MONTHS_TR[d.getMonth()]}`
}

const navBtn = {
  width: 32, height: 32, borderRadius: '50%', background: 'var(--surface2)',
  border: '1px solid var(--border)', display: 'flex',
  alignItems: 'center', justifyContent: 'center', padding: 0,
}
