import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Info, X, Check, Lightbulb, Dumbbell, Timer, Pause, Play,
  ChevronRight, Trophy, TrendingUp, Calendar, SlidersHorizontal,
  Plus, Trash2, Edit3, Copy, Sparkles, Zap, Target, Flame,
  ArrowRight, GripVertical, ChevronDown,
} from 'lucide-react'
import { useUser } from '../context/UserContext'
import { ScreenHeader, Card, SectionLabel, Button, Pill } from '../components/UI'
import { EXERCISES, EXERCISE_LIST, MUSCLE_GROUPS, EQUIPMENT } from '../data/exercises'
import { PROGRAMS, PROGRAM_LIST, recommendedProgram, recommendByFrequency } from '../data/workouts'
import MuscleMap from '../components/MuscleMap'

/* ========== RENK PALETİ ========== */

const PROG_COLORS = {
  ppl:        { gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', icon: '⚡', accent: '#764ba2', soft: 'rgba(118,75,162,.12)' },
  upperLower: { gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', icon: '🔥', accent: '#f5576c', soft: 'rgba(245,87,108,.12)' },
  fullBody:   { gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', icon: '💪', accent: '#4facfe', soft: 'rgba(79,172,254,.12)' },
  home:       { gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', icon: '🏠', accent: '#43e97b', soft: 'rgba(67,233,123,.12)' },
}

const CUSTOM_GRADIENT = 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
const CUSTOM_ACCENT = '#fa709a'

const DIFF_STYLE = {
  Zor:   { bg: 'rgba(245,87,108,.12)', color: '#f5576c' },
  Orta:  { bg: 'rgba(250,175,0,.12)',  color: '#faaf00' },
  Kolay: { bg: 'rgba(67,233,123,.12)', color: '#43e97b' },
}

const GROUP_COLORS = {
  chest:     { gradient: 'linear-gradient(135deg, #f5576c, #ff6b81)', accent: '#f5576c' },
  back:      { gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)', accent: '#4facfe' },
  legs:      { gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)', accent: '#43e97b' },
  shoulders: { gradient: 'linear-gradient(135deg, #fa709a, #fee140)', accent: '#fa709a' },
  arms:      { gradient: 'linear-gradient(135deg, #667eea, #764ba2)', accent: '#764ba2' },
  core:      { gradient: 'linear-gradient(135deg, #f093fb, #f5576c)', accent: '#f093fb' },
}

/* ========== KAS GRUBU İKONLARI (anatomik SVG) ========== */

function MuscleIcon({ group, size = 22, color = '#fff' }) {
  const s = size
  switch (group) {
    case 'chest':
      // İki pektoral kas ovali
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M3.5 8c0-1.5 1-3 3-3 2 0 4 1.5 5.5 1.5S15.5 5 17.5 5c2 0 3 1.5 3 3 0 2.5-1.5 5-4 6-1.5.6-3 .5-4.5-.5-1.5 1-3 1.1-4.5.5-2.5-1-4-3.5-4-6Z" fill={color} />
        </svg>
      )
    case 'back':
      // V şekli — kanatlar / latissimus
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M12 4c-1.5 2-3.5 4-7 5.5C3 10 3 13 4.5 15.5 6 18 9 20 12 20s6-2 7.5-4.5C21 13 21 10 19 9.5 15.5 8 13.5 6 12 4Z"
            fill={color} opacity=".9" />
          <path d="M12 6v13" stroke={color} strokeWidth="1.5" opacity=".4" />
        </svg>
      )
    case 'legs':
      // İki bacak silueti
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M7.5 3c-.3 3 .2 6 .5 9 .3 3 0 6-.5 9 1.2 0 2.2 0 2.5-.2.3-.3.5-2.5.5-4.3.2-2.5 0-5.5.5-8 .3-1.6.5-3.5.5-5.5H7.5Z" fill={color} />
          <path d="M13.5 3c0 2 .2 3.9.5 5.5.5 2.5.3 5.5.5 8 0 1.8.2 4 .5 4.3.3.2 1.3.2 2.5.2-.5-3-.8-6-.5-9 .3-3 .8-6 .5-9h-4Z" fill={color} />
        </svg>
      )
    case 'shoulders':
      // Yuvarlak omuz / deltoid
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M3 14c0-5 4-9 9-9s9 4 9 9c0 1-.5 2-1.5 2H4.5C3.5 16 3 15 3 14Z" fill={color} />
          <circle cx="6.5" cy="13" r="2.5" fill={color} opacity=".6" />
          <circle cx="17.5" cy="13" r="2.5" fill={color} opacity=".6" />
        </svg>
      )
    case 'arms':
      // Bicep flex eğrisi
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <path d="M5 18c1.5-1 2-2.5 2.5-4 .5-2 1-4 3-5 1.5-.8 3 0 4.5.5 1.5.5 3 1 3.5 2.5.3 1 .2 2-.5 3" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M10 9c0-2 1.5-3.5 3-4" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" opacity=".7" />
          <circle cx="18.5" cy="9" r="2" fill={color} />
        </svg>
      )
    case 'core':
      // Six-pack grid
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <rect x="5" y="3.5" width="14" height="17" rx="6" stroke={color} strokeWidth="1.5" fill="none" opacity=".5" />
          <rect x="7" y="5.5" width="4.5" height="3.5" rx="1.5" fill={color} />
          <rect x="12.5" y="5.5" width="4.5" height="3.5" rx="1.5" fill={color} />
          <rect x="7" y="10" width="4.5" height="3.5" rx="1.5" fill={color} />
          <rect x="12.5" y="10" width="4.5" height="3.5" rx="1.5" fill={color} />
          <rect x="7" y="14.5" width="4.5" height="3.5" rx="1.5" fill={color} />
          <rect x="12.5" y="14.5" width="4.5" height="3.5" rx="1.5" fill={color} />
        </svg>
      )
    default:
      return <Dumbbell size={size} color={color} />
  }
}

/* ========== TABS ========== */

const TABS = [
  { id: 'program',  label: 'Program', icon: Calendar },
  { id: 'browse',   label: 'Egzersizler', icon: Dumbbell },
  { id: 'muscles',  label: 'Kaslar', icon: Target },
]

/* ========== MAIN ========== */

export default function Workout() {
  const { profile, selectedProgram, setSelectedProgram, customPrograms } = useUser()
  const recommended = profile ? recommendedProgram(profile.goal) : 'fullBody'

  const [tab, setTab] = useState('program')
  const [programId, setProgramId] = useState(selectedProgram || recommended)
  const [dayIdx, setDayIdx] = useState(0)
  const [detail, setDetail] = useState(null)
  const [filterGroup, setFilterGroup] = useState('all')
  const [rest, setRest] = useState(null)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [editorOpen, setEditorOpen] = useState(null) // program id to edit
  const [creatorOpen, setCreatorOpen] = useState(false)

  // İlk girişte program seçilmemişse seçtir
  const needsSelection = !selectedProgram

  const allPrograms = useMemo(() => ({
    ...PROGRAMS,
    ...customPrograms,
  }), [customPrograms])

  const program = allPrograms[programId] || PROGRAMS.fullBody
  const day = program.days[Math.min(dayIdx, program.days.length - 1)]
  const progColor = PROG_COLORS[programId] || { gradient: CUSTOM_GRADIENT, icon: '⭐', accent: CUSTOM_ACCENT, soft: 'rgba(250,113,154,.12)' }

  const startRest = (exId, total) => setRest({ exId, secs: total, total })
  const stopRest  = () => setRest(null)

  const choose = (id) => {
    setProgramId(id)
    setSelectedProgram(id)
    setDayIdx(0)
    setPickerOpen(false)
  }

  if (needsSelection) {
    return <ProgramOnboarding onChoose={choose} recommended={recommended} customPrograms={customPrograms} onCreateCustom={() => setCreatorOpen(true)} />
  }

  return (
    <div className="fade-in" style={{ paddingBottom: 6 }}>
      <ScreenHeader
        overline={tab === 'program' ? `${program.name}` : 'Antrenman'}
        title={tab === 'program' ? day.focus : TABS.find(t => t.id === tab).label}
        right={tab === 'program' ? (
          <Pill bg={progColor.soft} color={progColor.accent} style={{ fontWeight: 600 }}>{day.day}</Pill>
        ) : null}
      />

      <div style={{ padding: '0 16px' }}>
        {/* Sekmeler */}
        <div style={{
          display: 'flex', gap: 4, background: 'var(--bg2)',
          borderRadius: 'var(--r-pill)', padding: 3, marginBottom: 14,
        }}>
          {TABS.map((t) => {
            const active = t.id === tab
            const Icon = t.icon
            return (
              <button key={t.id} onClick={() => setTab(t.id)} className="btn" style={{
                flex: 1, padding: '9px 6px', border: 'none', borderRadius: 'var(--r-pill)',
                fontSize: 12, fontWeight: 600,
                background: active ? 'var(--surface)' : 'transparent',
                color: active ? 'var(--ink)' : 'var(--ink3)',
                boxShadow: active ? 'var(--shadow-sm)' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
              }}>
                <Icon size={13} />
                {t.label}
              </button>
            )
          })}
        </div>

        {tab === 'program' && (
          <ProgramTab
            program={program} programId={programId} progColor={progColor}
            day={day} dayIdx={dayIdx} setDayIdx={setDayIdx}
            onOpenDetail={setDetail} onStartRest={startRest}
            onChangeProgram={() => setPickerOpen(true)}
            onEditProgram={() => setEditorOpen(programId)}
            isCustom={!!customPrograms[programId]}
          />
        )}
        {tab === 'browse' && (
          <BrowseTab filterGroup={filterGroup} setFilterGroup={setFilterGroup} onOpenDetail={setDetail} />
        )}
        {tab === 'muscles' && (
          <MusclesTab onPick={(g) => { setFilterGroup(g); setTab('browse') }} />
        )}
      </div>

      {pickerOpen && (
        <ProgramPicker
          currentId={programId} onChoose={choose} onClose={() => setPickerOpen(false)}
          customPrograms={customPrograms} onCreateCustom={() => { setPickerOpen(false); setCreatorOpen(true) }}
          onEditProgram={(id) => { setPickerOpen(false); setEditorOpen(id) }}
        />
      )}
      {creatorOpen && (
        <ProgramEditor
          onSave={(p) => { setCreatorOpen(false); choose(p.id) }}
          onClose={() => setCreatorOpen(false)}
        />
      )}
      {editorOpen && (
        <ProgramEditor
          program={allPrograms[editorOpen]}
          onSave={(p) => { setEditorOpen(null); setProgramId(p.id) }}
          onClose={() => setEditorOpen(null)}
        />
      )}
      {detail && <ExerciseModal ex={EXERCISES[detail]} onClose={() => setDetail(null)} />}
      {rest && <RestTimer rest={rest} setRest={setRest} onStop={stopRest} />}
    </div>
  )
}

/* ============================================================
   PROGRAM ONBOARDING (İlk giriş — program seçim ekranı)
   ============================================================ */

function ProgramOnboarding({ onChoose, recommended, customPrograms, onCreateCustom }) {
  const programs = PROGRAM_LIST.filter(p => p.id !== 'home')
  const allCustom = Object.values(customPrograms)

  return (
    <div className="fade-in" style={{ minHeight: '100vh', padding: '0 0 32px' }}>
      {/* Hero */}
      <div style={{
        padding: '40px 20px 30px', textAlign: 'center',
        background: 'linear-gradient(180deg, rgba(102,126,234,.15) 0%, transparent 100%)',
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 20, margin: '0 auto 16px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 32px rgba(102,126,234,.35)',
        }}>
          <Dumbbell size={28} color="#fff" />
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: 'var(--ink)', marginBottom: 8 }}>
          Antrenman Programını Seç
        </h1>
        <p style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.6, maxWidth: 300, margin: '0 auto' }}>
          Seviyene ve hedefine uygun bir program seç veya kendi programını oluştur
        </p>
      </div>

      <div style={{ padding: '0 16px' }}>
        {/* Hazır programlar */}
        <SectionLabel style={{ marginTop: 8 }}>Hazır Programlar</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="stagger">
          {programs.map((p) => {
            const c = PROG_COLORS[p.id] || { gradient: CUSTOM_GRADIENT, icon: '⭐', accent: CUSTOM_ACCENT }
            const isRec = p.id === recommended
            return (
              <button key={p.id} onClick={() => onChoose(p.id)} className="btn card-hover" style={{
                width: '100%', textAlign: 'left', border: 'none', borderRadius: 18,
                background: 'var(--surface)', overflow: 'hidden', padding: 0,
              }}>
                {/* Gradient top strip */}
                <div style={{ height: 4, background: c.gradient }} />
                <div style={{ padding: '16px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 16, flexShrink: 0,
                    background: c.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 24, boxShadow: `0 4px 16px ${c.accent}44`,
                  }}>
                    {c.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--ink)' }}>{p.name}</span>
                      {isRec && (
                        <span style={{
                          padding: '2px 8px', borderRadius: 'var(--r-pill)',
                          background: c.gradient, color: '#fff',
                          fontSize: 10, fontWeight: 700,
                        }}>ÖNERİLEN</span>
                      )}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ink2)', marginTop: 4, lineHeight: 1.4 }}>{p.desc}</div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                      <span style={{ ...tagStyle, background: c.soft, color: c.accent }}>
                        <Calendar size={10} /> {p.frequency} gün
                      </span>
                      <span style={{ ...tagStyle, background: c.soft, color: c.accent }}>{p.level}</span>
                    </div>
                  </div>
                  <ChevronRight size={18} color="var(--ink3)" />
                </div>
              </button>
            )
          })}
        </div>

        {/* Ev programı */}
        <div style={{ marginTop: 16 }}>
          <button onClick={() => onChoose('home')} className="btn card-hover" style={{
            width: '100%', textAlign: 'left', border: '1.5px dashed var(--border)',
            borderRadius: 18, background: 'var(--surface)', padding: '14px 18px',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <span style={{ fontSize: 28 }}>🏠</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>Ev — Ekipmansız</div>
              <div style={{ fontSize: 12, color: 'var(--ink3)' }}>Hiç ekipman gerekmez</div>
            </div>
            <ChevronRight size={16} color="var(--ink3)" />
          </button>
        </div>

        {/* Özel programlar */}
        {allCustom.length > 0 && (
          <>
            <SectionLabel style={{ marginTop: 24 }}>Özel Programların</SectionLabel>
            {allCustom.map(p => (
              <button key={p.id} onClick={() => onChoose(p.id)} className="btn card-hover" style={{
                width: '100%', textAlign: 'left', border: 'none', borderRadius: 18,
                background: 'var(--surface)', overflow: 'hidden', padding: 0, marginBottom: 10,
              }}>
                <div style={{ height: 4, background: CUSTOM_GRADIENT }} />
                <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 24 }}>⭐</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)' }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink3)' }}>{p.days.length} gün · Özel</div>
                  </div>
                  <ChevronRight size={16} color="var(--ink3)" />
                </div>
              </button>
            ))}
          </>
        )}

        {/* Özel program oluştur */}
        <button onClick={onCreateCustom} className="btn" style={{
          width: '100%', marginTop: 20, padding: 16, borderRadius: 18,
          background: CUSTOM_GRADIENT, border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          color: '#fff', fontSize: 15, fontWeight: 700,
          boxShadow: '0 8px 24px rgba(250,113,154,.3)',
        }}>
          <Plus size={18} /> Özel Program Oluştur
        </button>
      </div>
    </div>
  )
}

const tagStyle = {
  display: 'inline-flex', alignItems: 'center', gap: 4,
  padding: '3px 9px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 600,
}

/* ============================================================
   PROGRAM TAB
   ============================================================ */

function ProgramTab({ program, programId, progColor, day, dayIdx, setDayIdx, onOpenDetail, onStartRest, onChangeProgram, onEditProgram, isCustom }) {
  return (
    <>
      {/* Aktif program kartı */}
      <button onClick={onChangeProgram} className="btn card-hover" style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 12,
        padding: 0, background: 'var(--surface)', border: 'none',
        borderRadius: 18, textAlign: 'left', marginBottom: 12, overflow: 'hidden',
      }}>
        <div style={{ height: 4, width: '100%', background: progColor.gradient, position: 'absolute', top: 0, left: 0, right: 0 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 16px', width: '100%', position: 'relative' }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14, flexShrink: 0,
            background: progColor.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, boxShadow: `0 4px 12px ${progColor.accent}44`,
          }}>
            {progColor.icon}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: progColor.accent, textTransform: 'uppercase', letterSpacing: '.5px' }}>AKTİF PROGRAM</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)', marginTop: 2 }}>{program.name}</div>
            <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 1 }}>
              Haftada {program.frequency || program.days.length} gün · {program.level || 'Özel'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {isCustom && (
              <button onClick={(e) => { e.stopPropagation(); onEditProgram() }} className="btn" style={{
                width: 34, height: 34, borderRadius: 10, border: 'none',
                background: progColor.soft, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Edit3 size={14} color={progColor.accent} />
              </button>
            )}
            <SlidersHorizontal size={16} color="var(--ink3)" />
          </div>
        </div>
      </button>

      {/* Gün seçici */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 14, paddingBottom: 2 }}>
        {program.days.map((d, i) => {
          const active = i === dayIdx
          return (
            <button key={i} className="choice" onClick={() => setDayIdx(i)} style={{
              padding: '8px 14px', borderRadius: 14, whiteSpace: 'nowrap',
              fontSize: 12, fontWeight: 600, flexShrink: 0, minWidth: 72,
              background: active ? progColor.gradient : 'var(--surface)',
              color: active ? '#fff' : 'var(--ink2)',
              border: active ? 'none' : '1px solid var(--border)',
              boxShadow: active ? `0 4px 12px ${progColor.accent}44` : 'none',
            }}>
              <div style={{ fontSize: 10, opacity: active ? .85 : .6, marginBottom: 2 }}>{d.day.slice(0, 3)}</div>
              <div style={{ fontSize: 11, fontWeight: 700 }}>{d.focus}</div>
            </button>
          )
        })}
      </div>

      {/* Egzersiz kartları */}
      <div className="stagger">
        {day.exercises.map((item, idx) => (
          <ProgramExerciseCard
            key={`${day.day}-${item.ex}-${idx}`}
            item={item} idx={idx} progColor={progColor}
            onOpenDetail={onOpenDetail} onStartRest={onStartRest}
          />
        ))}
      </div>
    </>
  )
}

function ProgramExerciseCard({ item, idx, progColor, onOpenDetail, onStartRest }) {
  const ex = EXERCISES[item.ex]
  if (!ex) return null
  const { todaySession, lastSession, recordSet, oneRM } = useUser()
  const session = todaySession(ex.id)
  const last = lastSession(ex.id)
  const ds = DIFF_STYLE[ex.difficulty]
  const eqLabel = EQUIPMENT[ex.equipment]?.label || ''
  const targetSets = item.sets
  const completedCount = session.sets.length
  const allDone = completedCount >= targetSets
  const suggested = last?.sets?.[0]?.weight || 20

  return (
    <Card hover style={{ padding: 0, overflow: 'hidden', borderRadius: 18 }}>
      <button onClick={() => onOpenDetail(ex.id)} className="btn" style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 12,
        padding: '14px 16px', background: 'transparent', border: 'none', textAlign: 'left',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12, flexShrink: 0,
          background: allDone ? progColor.gradient : 'var(--bg2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 600,
          color: allDone ? '#fff' : 'var(--ink2)',
          boxShadow: allDone ? `0 4px 12px ${progColor.accent}44` : 'none',
          transition: 'all .3s var(--ease-spring)',
        }}>
          {allDone ? <Check size={17} /> : idx + 1}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ink)' }}>{ex.name}</div>
          <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 2, display: 'flex', gap: 8 }}>
            <span>{targetSets} × {item.reps}</span>
            <span>·</span>
            <span>{eqLabel}</span>
            <span>·</span>
            <span style={{ color: ds.color, fontWeight: 600 }}>{ex.difficulty}</span>
          </div>
        </div>
        <Info size={16} color="var(--ink3)" />
      </button>

      {last && (
        <div style={{
          margin: '0 14px 10px', padding: '7px 10px', background: 'var(--bg2)',
          borderRadius: 10, fontSize: 11, color: 'var(--ink2)',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <Trophy size={11} color="#faaf00" />
          Geçen: {last.sets.map(s => `${s.weight}×${s.reps}`).join(' · ')}
        </div>
      )}

      <SetTracker
        targetSets={targetSets} targetReps={item.reps}
        session={session} suggestedWeight={suggested}
        progColor={progColor}
        onComplete={(setIdx, set) => {
          recordSet(ex.id, setIdx, set)
          onStartRest(ex.id, ex.defaultRestSec || 90)
        }}
      />

      {session.sets.length > 0 && (
        <div style={{
          margin: '0 14px 14px', display: 'flex', alignItems: 'center', gap: 6,
          fontSize: 11, color: progColor.accent, fontWeight: 600,
        }}>
          <TrendingUp size={11} />
          Tahmini 1RM: {Math.max(...session.sets.map(s => oneRM(s.weight, s.reps)))} kg
        </div>
      )}
    </Card>
  )
}

function SetTracker({ targetSets, targetReps, session, suggestedWeight, progColor, onComplete }) {
  const rows = Array.from({ length: targetSets }).map((_, i) => session.sets[i] || { weight: '', reps: '', _empty: true })

  return (
    <div style={{ padding: '0 14px 14px' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '28px 1fr 1fr 44px',
        gap: 8, fontSize: 10, color: 'var(--ink3)', fontWeight: 600,
        textTransform: 'uppercase', letterSpacing: '.4px', padding: '0 4px 6px',
      }}>
        <span>SET</span><span>KG</span><span>TEKRAR</span><span></span>
      </div>
      {rows.map((row, i) => (
        <SetRow key={i} index={i} row={row} targetReps={targetReps}
          suggestedWeight={suggestedWeight} progColor={progColor}
          onComplete={(s) => onComplete(i, s)} />
      ))}
    </div>
  )
}

function SetRow({ index, row, targetReps, suggestedWeight, progColor, onComplete }) {
  const done = !row._empty
  const [weight, setWeight] = useState(done ? row.weight : '')
  const [reps, setReps] = useState(done ? row.reps : '')

  useEffect(() => {
    if (done) { setWeight(row.weight); setReps(row.reps) }
  }, [done, row.weight, row.reps])

  const placeholderReps = isNaN(+targetReps) ? '' : targetReps
  const canSave = weight !== '' && reps !== '' && +weight >= 0 && +reps > 0

  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '28px 1fr 1fr 44px',
      gap: 8, alignItems: 'center', padding: '4px 0',
    }}>
      <div style={{
        width: 26, height: 26, borderRadius: 8,
        background: done ? progColor.soft : 'var(--surface2)',
        color: done ? progColor.accent : 'var(--ink2)',
        fontSize: 11, fontWeight: 600,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>{index + 1}</div>
      <input type="number" inputMode="decimal" value={weight}
        onChange={(e) => setWeight(e.target.value)} placeholder={String(suggestedWeight)}
        disabled={done} style={setInp(done, progColor)} />
      <input type="number" inputMode="numeric" value={reps}
        onChange={(e) => setReps(e.target.value)} placeholder={placeholderReps}
        disabled={done} style={setInp(done, progColor)} />
      <button onClick={() => canSave && !done && onComplete({ weight: +weight, reps: +reps })}
        disabled={done || !canSave} className="btn"
        style={{
          width: 38, height: 38, borderRadius: 12,
          background: done ? progColor.gradient : (canSave ? 'var(--invert)' : 'var(--surface2)'),
          color: done ? '#fff' : (canSave ? 'var(--invert-fg)' : 'var(--ink3)'),
          border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: done || canSave ? 1 : .5, justifySelf: 'end',
          boxShadow: done ? `0 4px 12px ${progColor.accent}44` : 'none',
        }}>
        <Check size={15} />
      </button>
    </div>
  )
}

const setInp = (done, progColor) => ({
  width: '100%', padding: '9px 10px', borderRadius: 10,
  borderWidth: '1.5px', borderStyle: 'solid',
  borderColor: done ? 'transparent' : 'var(--inp-border)',
  background: done ? progColor.soft : 'var(--inp-bg)',
  color: done ? progColor.accent : 'var(--ink)',
  fontSize: 14, fontWeight: 600, textAlign: 'center', outline: 'none',
  fontVariantNumeric: 'tabular-nums',
})

/* ============================================================
   REST TIMER
   ============================================================ */

function RestTimer({ rest, setRest, onStop }) {
  const [paused, setPaused] = useState(false)
  const tickRef = useRef(null)

  useEffect(() => {
    if (paused) return
    tickRef.current = setInterval(() => {
      setRest((prev) => {
        if (!prev) return prev
        const next = prev.secs - 1
        if (next <= 0) {
          clearInterval(tickRef.current)
          try { navigator.vibrate?.(120) } catch {}
          return null
        }
        return { ...prev, secs: next }
      })
    }, 1000)
    return () => clearInterval(tickRef.current)
  }, [paused, setRest])

  const m = Math.floor(rest.secs / 60)
  const s = rest.secs % 60
  const pct = 1 - rest.secs / rest.total
  const add = (delta) => setRest((p) => p && ({ ...p, secs: Math.max(1, p.secs + delta), total: Math.max(p.total, p.secs + delta) }))

  return (
    <div style={{
      position: 'fixed', left: 0, right: 0, bottom: 80, zIndex: 90,
      maxWidth: 420, margin: '0 auto', padding: '0 16px',
    }} className="slide-up">
      <div style={{
        background: 'var(--invert)', color: 'var(--invert-fg)',
        borderRadius: 18, padding: '12px 14px',
        display: 'flex', alignItems: 'center', gap: 12,
        boxShadow: 'var(--shadow-lg)',
      }}>
        <div style={{ position: 'relative', width: 56, height: 56, flexShrink: 0 }}>
          <svg width="56" height="56" viewBox="0 0 80 80" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="6" />
            <circle cx="40" cy="40" r="34" fill="none" stroke="url(#timerGrad)" strokeWidth="6"
              strokeLinecap="round" strokeDasharray={2 * Math.PI * 34}
              strokeDashoffset={(2 * Math.PI * 34) * pct}
              style={{ transition: 'stroke-dashoffset .9s linear' }} />
            <defs>
              <linearGradient id="timerGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
          </svg>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, fontVariantNumeric: 'tabular-nums',
          }}>
            {m}:{String(s).padStart(2, '0')}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, opacity: .65, fontWeight: 600 }}>DİNLENME</div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>{paused ? 'Duraklatıldı' : 'Çalışıyor'}</div>
        </div>
        <button onClick={() => add(-15)} className="btn" style={timerBtn}>-15</button>
        <button onClick={() => add(15)} className="btn" style={timerBtn}>+15</button>
        <button onClick={() => setPaused(p => !p)} className="btn" style={timerCircleBtn}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
        <button onClick={onStop} className="btn" style={{ ...timerCircleBtn, background: 'rgba(255,255,255,.18)' }}>
          <X size={14} />
        </button>
      </div>
    </div>
  )
}

const timerBtn = {
  padding: '7px 9px', fontSize: 11, fontWeight: 600, borderRadius: 10,
  background: 'rgba(255,255,255,.12)', color: 'inherit', border: 'none',
}
const timerCircleBtn = {
  width: 32, height: 32, borderRadius: '50%',
  background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff',
  border: 'none', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
}

/* ============================================================
   BROWSE TAB
   ============================================================ */

function BrowseTab({ filterGroup, setFilterGroup, onOpenDetail }) {
  const groups = [['all', 'Tümü'], ...Object.entries(MUSCLE_GROUPS).map(([k, g]) => [k, g.label])]
  const filtered = filterGroup === 'all' ? EXERCISE_LIST : EXERCISE_LIST.filter((ex) => ex.muscleGroup === filterGroup)
  const gc = GROUP_COLORS[filterGroup]

  return (
    <>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 14, paddingBottom: 2 }}>
        {groups.map(([key, label]) => {
          const active = key === filterGroup
          const color = GROUP_COLORS[key]
          return (
            <button key={key} className="choice" onClick={() => setFilterGroup(key)} style={{
              padding: '8px 12px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
              fontSize: 12, fontWeight: 600, flexShrink: 0,
              background: active ? (color?.gradient || 'var(--accent)') : 'var(--surface)',
              color: active ? '#fff' : 'var(--ink2)',
              border: active ? 'none' : '1.5px solid var(--border)',
              display: 'inline-flex', alignItems: 'center', gap: 6,
              boxShadow: active && color ? `0 4px 12px ${color.accent}44` : 'none',
            }}>
              {key !== 'all' && (
                <MuscleIcon group={key} size={14} color={active ? '#fff' : (color?.accent || 'var(--ink2)')} />
              )}
              {label}
            </button>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 32, color: 'var(--ink3)', fontSize: 13 }}>
          Bu kas grubu için egzersiz bulunamadı.
        </div>
      )}

      <div className="stagger">
        {filtered.map((ex) => (
          <BrowseRow key={ex.id} ex={ex} onClick={() => onOpenDetail(ex.id)} />
        ))}
      </div>
    </>
  )
}

function BrowseRow({ ex, onClick }) {
  const ds = DIFF_STYLE[ex.difficulty]
  const eq = EQUIPMENT[ex.equipment]?.label || ''
  const g = MUSCLE_GROUPS[ex.muscleGroup]
  const gc = GROUP_COLORS[ex.muscleGroup]

  return (
    <button onClick={onClick} className="btn card-hover" style={{
      width: '100%', display: 'flex', alignItems: 'center', gap: 12,
      padding: '13px 14px', background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 18, textAlign: 'left', marginBottom: 8,
    }}>
      <div style={{
        width: 42, height: 42, borderRadius: 12, flexShrink: 0,
        background: gc?.gradient || 'var(--bg2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: gc ? `0 3px 10px ${gc.accent}33` : 'none',
      }}>
        <MuscleIcon group={ex.muscleGroup} size={22} color="#fff" />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{ex.name}</div>
        <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 2 }}>
          {g?.label} · {eq}
        </div>
      </div>
      <span style={{
        padding: '3px 9px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 600,
        background: ds.bg, color: ds.color,
      }}>{ex.difficulty}</span>
      <ChevronRight size={16} color="var(--ink3)" />
    </button>
  )
}

/* ============================================================
   MUSCLES TAB
   ============================================================ */

function MusclesTab({ onPick }) {
  const counts = useMemo(() => {
    const c = {}
    for (const ex of EXERCISE_LIST) c[ex.muscleGroup] = (c[ex.muscleGroup] || 0) + 1
    return c
  }, [])

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }} className="stagger">
      {Object.entries(MUSCLE_GROUPS).map(([key, g]) => {
        const gc = GROUP_COLORS[key]
        return (
          <button key={key} onClick={() => onPick(key)} className="btn card-hover" style={{
            padding: 0, borderRadius: 18, border: 'none', background: 'var(--surface)',
            overflow: 'hidden', textAlign: 'left',
          }}>
            <div style={{ height: 4, background: gc?.gradient }} />
            <div style={{ padding: '16px 14px' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14, marginBottom: 10,
                background: gc?.gradient || 'var(--bg2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: gc ? `0 4px 14px ${gc.accent}33` : 'none',
              }}>
                <MuscleIcon group={key} size={24} color="#fff" />
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{g.label}</div>
              <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2 }}>
                {counts[key] || 0} egzersiz
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}

/* ============================================================
   PROGRAM PICKER (değişiklik bottom sheet)
   ============================================================ */

function ProgramPicker({ currentId, onChoose, onClose, customPrograms, onCreateCustom, onEditProgram }) {
  const [freq, setFreq] = useState(PROGRAMS[currentId]?.frequency || 3)
  const suggested = recommendByFrequency(freq)
  const programs = PROGRAM_LIST.filter(p => p.id !== 'home')
  const allCustom = Object.values(customPrograms)

  return (
    <div className="fade-in" style={{
      position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,.55)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      maxWidth: 420, margin: '0 auto', backdropFilter: 'blur(4px)',
    }} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{
        background: 'var(--bg)', borderRadius: '24px 24px 0 0', width: '100%',
        padding: '14px 18px 28px', maxHeight: '92vh', overflowY: 'auto',
        animation: 'slideUp .35s var(--ease-out)',
      }}>
        <div style={{ width: 40, height: 4, background: 'var(--inp-border)', borderRadius: 2, margin: '0 auto 14px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }}>Program Değiştir</h2>
          <button onClick={onClose} className="btn" style={closeBtnStyle}>
            <X size={15} color="var(--ink)" />
          </button>
        </div>

        {/* Frekans */}
        <SectionLabel>Haftalık gün sayısı</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 20 }}>
          {[3, 4, 5, 6].map((n) => {
            const active = freq === n
            return (
              <button key={n} onClick={() => setFreq(n)} className={`choice ${active ? 'is-active' : ''}`} style={{
                padding: '12px 6px', borderRadius: 14,
                background: active ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'var(--surface)',
                border: active ? 'none' : '1.5px solid var(--border)',
                color: active ? '#fff' : 'var(--ink)',
                fontSize: 16, fontWeight: 700, textAlign: 'center',
                boxShadow: active ? '0 4px 16px rgba(102,126,234,.35)' : 'none',
              }}>
                {n}
                <div style={{ fontSize: 10, fontWeight: 600, opacity: .8, marginTop: 2 }}>gün</div>
              </button>
            )
          })}
        </div>

        {/* Programlar */}
        <SectionLabel>Hazır Programlar</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
          {programs.map((p) => {
            const c = PROG_COLORS[p.id]
            const isCurrent = p.id === currentId
            const isSuggested = p.id === suggested
            return (
              <button key={p.id} onClick={() => onChoose(p.id)} className={`choice ${isCurrent ? 'is-active' : ''}`}
                style={{
                  padding: 0, borderRadius: 18, textAlign: 'left', overflow: 'hidden',
                  background: 'var(--surface)',
                  border: isCurrent ? `2px solid ${c.accent}` : '1.5px solid var(--border)',
                }}>
                <div style={{ height: 3, background: c.gradient }} />
                <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 14, flexShrink: 0,
                    background: c.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, boxShadow: `0 4px 12px ${c.accent}44`,
                  }}>
                    {c.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{p.name}</span>
                      {isSuggested && !isCurrent && (
                        <span style={{ padding: '2px 7px', borderRadius: 'var(--r-pill)', background: c.gradient, color: '#fff', fontSize: 9, fontWeight: 700 }}>ÖNERİLEN</span>
                      )}
                      {isCurrent && (
                        <span style={{ padding: '2px 7px', borderRadius: 'var(--r-pill)', background: c.accent, color: '#fff', fontSize: 9, fontWeight: 700 }}>AKTİF</span>
                      )}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ink2)', marginTop: 3 }}>{p.desc}</div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                      <span style={{ ...tagStyle, background: c.soft, color: c.accent }}>{p.frequency} gün</span>
                      <span style={{ ...tagStyle, background: c.soft, color: c.accent }}>{p.level}</span>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Özel programlar */}
        {allCustom.length > 0 && (
          <>
            <SectionLabel>Özel Programların</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {allCustom.map(p => (
                <button key={p.id} onClick={() => onChoose(p.id)} className="choice"
                  style={{
                    padding: 0, borderRadius: 18, textAlign: 'left', overflow: 'hidden',
                    background: 'var(--surface)', border: currentId === p.id ? `2px solid ${CUSTOM_ACCENT}` : '1.5px solid var(--border)',
                  }}>
                  <div style={{ height: 3, background: CUSTOM_GRADIENT }} />
                  <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 24 }}>⭐</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--ink3)' }}>{p.days.length} gün</div>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); onEditProgram(p.id) }} className="btn" style={{
                      width: 30, height: 30, borderRadius: 8, border: 'none',
                      background: 'rgba(250,113,154,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Edit3 size={13} color={CUSTOM_ACCENT} />
                    </button>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        <button onClick={onCreateCustom} className="btn" style={{
          width: '100%', padding: 14, borderRadius: 'var(--r-pill)',
          background: CUSTOM_GRADIENT, border: 'none',
          color: '#fff', fontSize: 14, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          boxShadow: '0 6px 20px rgba(250,113,154,.3)',
        }}>
          <Plus size={16} /> Özel Program Oluştur
        </button>
      </div>
    </div>
  )
}

/* ============================================================
   PROGRAM EDITOR (özel program oluşturma/düzenleme)
   ============================================================ */

function ProgramEditor({ program, onSave, onClose }) {
  const { saveCustomProgram, deleteCustomProgram } = useUser()
  const isNew = !program || !program.id?.startsWith('custom_')

  const [name, setName] = useState(program?.name || '')
  const [days, setDays] = useState(
    program?.days
      ? program.days.map(d => ({ ...d, exercises: d.exercises.map(e => ({ ...e })) }))
      : [{ day: 'Pazartesi', focus: 'Gün 1', exercises: [] }]
  )
  const [activeDayIdx, setActiveDayIdx] = useState(0)
  const [exPickerOpen, setExPickerOpen] = useState(false)
  const [editingEx, setEditingEx] = useState(null) // { idx, item }

  const DAY_NAMES = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar']

  const activeDay = days[activeDayIdx] || days[0]

  const addDay = () => {
    if (days.length >= 7) return
    const nextName = DAY_NAMES[days.length] || `Gün ${days.length + 1}`
    setDays([...days, { day: nextName, focus: `Gün ${days.length + 1}`, exercises: [] }])
    setActiveDayIdx(days.length)
  }

  const removeDay = (idx) => {
    if (days.length <= 1) return
    const next = days.filter((_, i) => i !== idx)
    setDays(next)
    if (activeDayIdx >= next.length) setActiveDayIdx(next.length - 1)
  }

  const updateFocus = (idx, focus) => {
    setDays(days.map((d, i) => i === idx ? { ...d, focus } : d))
  }

  const addExercise = (exId) => {
    setDays(days.map((d, i) => {
      if (i !== activeDayIdx) return d
      return { ...d, exercises: [...d.exercises, { ex: exId, sets: 3, reps: '8-10' }] }
    }))
    setExPickerOpen(false)
  }

  const removeExercise = (exIdx) => {
    setDays(days.map((d, i) => {
      if (i !== activeDayIdx) return d
      return { ...d, exercises: d.exercises.filter((_, j) => j !== exIdx) }
    }))
  }

  const updateExercise = (exIdx, field, value) => {
    setDays(days.map((d, i) => {
      if (i !== activeDayIdx) return d
      return {
        ...d,
        exercises: d.exercises.map((e, j) => j === exIdx ? { ...e, [field]: value } : e),
      }
    }))
  }

  const handleSave = () => {
    if (!name.trim()) return
    const id = program?.id?.startsWith('custom_') ? program.id : `custom_${Date.now()}`
    const prog = {
      id, name: name.trim(),
      short: name.trim().slice(0, 3).toUpperCase(),
      desc: `Özel program — ${days.length} gün`,
      frequency: days.length, level: 'Özel',
      forGoals: ['muscle', 'gain', 'lose', 'maintain'],
      days,
    }
    saveCustomProgram(prog)
    onSave(prog)
  }

  const handleDelete = () => {
    if (program?.id) {
      deleteCustomProgram(program.id)
      onClose()
    }
  }

  const canSave = name.trim().length > 0 && days.every(d => d.exercises.length > 0)

  return (
    <div className="fade-in" style={{
      position: 'fixed', inset: 0, zIndex: 110, background: 'rgba(0,0,0,.6)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      maxWidth: 420, margin: '0 auto', backdropFilter: 'blur(4px)',
    }} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{
        background: 'var(--bg)', borderRadius: '24px 24px 0 0', width: '100%',
        padding: '14px 18px 28px', maxHeight: '95vh', overflowY: 'auto',
        animation: 'slideUp .35s var(--ease-out)',
      }}>
        <div style={{ width: 40, height: 4, background: 'var(--inp-border)', borderRadius: 2, margin: '0 auto 14px' }} />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }}>
            {isNew ? 'Yeni Program' : 'Programı Düzenle'}
          </h2>
          <button onClick={onClose} className="btn" style={closeBtnStyle}>
            <X size={15} color="var(--ink)" />
          </button>
        </div>

        {/* Program adı */}
        <SectionLabel>Program Adı</SectionLabel>
        <input value={name} onChange={(e) => setName(e.target.value)}
          placeholder="Örn: Benim PPL Programım"
          style={{
            width: '100%', padding: '12px 14px', borderRadius: 14,
            border: '1.5px solid var(--inp-border)', background: 'var(--inp-bg)',
            color: 'var(--ink)', fontSize: 15, fontWeight: 600, outline: 'none',
            marginBottom: 18,
          }}
        />

        {/* Gün seçici */}
        <SectionLabel>Günler</SectionLabel>
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 14, paddingBottom: 2, alignItems: 'center' }}>
          {days.map((d, i) => {
            const active = i === activeDayIdx
            return (
              <button key={i} onClick={() => setActiveDayIdx(i)} className="choice" style={{
                padding: '8px 14px', borderRadius: 14, whiteSpace: 'nowrap',
                fontSize: 12, fontWeight: 600, flexShrink: 0,
                background: active ? CUSTOM_GRADIENT : 'var(--surface)',
                color: active ? '#fff' : 'var(--ink2)',
                border: active ? 'none' : '1px solid var(--border)',
                boxShadow: active ? '0 4px 12px rgba(250,113,154,.3)' : 'none',
                position: 'relative',
              }}>
                {d.day.slice(0, 3)}
                {days.length > 1 && active && (
                  <span onClick={(e) => { e.stopPropagation(); removeDay(i) }} style={{
                    position: 'absolute', top: -6, right: -6,
                    width: 18, height: 18, borderRadius: '50%',
                    background: '#f5576c', color: '#fff',
                    fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>×</span>
                )}
              </button>
            )
          })}
          {days.length < 7 && (
            <button onClick={addDay} className="btn" style={{
              width: 36, height: 36, borderRadius: 12, flexShrink: 0,
              border: '1.5px dashed var(--border)', background: 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--ink3)',
            }}>
              <Plus size={16} />
            </button>
          )}
        </div>

        {/* Gün odak adı */}
        <div style={{ marginBottom: 14 }}>
          <input value={activeDay.focus}
            onChange={(e) => updateFocus(activeDayIdx, e.target.value)}
            placeholder="Gün odağı (örn: Push A)"
            style={{
              width: '100%', padding: '10px 14px', borderRadius: 12,
              border: '1.5px solid var(--inp-border)', background: 'var(--inp-bg)',
              color: 'var(--ink)', fontSize: 14, fontWeight: 500, outline: 'none',
            }}
          />
        </div>

        {/* Egzersiz listesi */}
        <SectionLabel>Egzersizler</SectionLabel>
        {activeDay.exercises.length === 0 && (
          <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--ink3)', fontSize: 13 }}>
            Henüz egzersiz eklenmedi
          </div>
        )}
        {activeDay.exercises.map((item, idx) => {
          const ex = EXERCISES[item.ex]
          if (!ex) return null
          const gc = GROUP_COLORS[ex.muscleGroup]
          return (
            <button key={idx} onClick={() => setEditingEx({ idx, item })} className="btn card-hover" style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', background: 'var(--surface)', borderRadius: 14,
              border: '1px solid var(--border)', marginBottom: 8, textAlign: 'left',
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 11, flexShrink: 0,
                background: gc?.gradient || 'var(--bg2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <MuscleIcon group={ex.muscleGroup} size={20} color="#fff" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{ex.name}</div>
                <div style={{ fontSize: 11, color: 'var(--ink3)', marginTop: 3, display: 'flex', gap: 6 }}>
                  <span style={{ color: CUSTOM_ACCENT, fontWeight: 700 }}>{item.sets} set</span>
                  <span>·</span>
                  <span>{item.reps} tekrar</span>
                </div>
              </div>
              <Edit3 size={14} color="var(--ink3)" />
              <button onClick={(e) => { e.stopPropagation(); removeExercise(idx) }} style={{
                width: 30, height: 30, borderRadius: 8, border: 'none',
                background: 'rgba(245,87,108,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', padding: 0,
              }}>
                <Trash2 size={13} color="#f5576c" />
              </button>
            </button>
          )
        })}

        <button onClick={() => setExPickerOpen(true)} className="btn" style={{
          width: '100%', padding: 12, borderRadius: 14,
          border: '1.5px dashed var(--border)', background: 'transparent',
          color: 'var(--ink2)', fontSize: 13, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          marginBottom: 18,
        }}>
          <Plus size={15} /> Egzersiz Ekle
        </button>

        {/* Alt butonlar */}
        <div style={{ display: 'flex', gap: 10 }}>
          {!isNew && (
            <button onClick={handleDelete} className="btn" style={{
              flex: 0, padding: '14px 18px', borderRadius: 'var(--r-pill)',
              background: 'rgba(245,87,108,.1)', border: 'none',
              color: '#f5576c', fontWeight: 700, fontSize: 14,
            }}>
              <Trash2 size={15} />
            </button>
          )}
          <button onClick={handleSave} disabled={!canSave} className="btn" style={{
            flex: 1, padding: 14, borderRadius: 'var(--r-pill)',
            background: canSave ? CUSTOM_GRADIENT : 'var(--surface2)',
            border: 'none', color: canSave ? '#fff' : 'var(--ink3)',
            fontSize: 14, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            boxShadow: canSave ? '0 6px 20px rgba(250,113,154,.3)' : 'none',
          }}>
            <Check size={16} /> {isNew ? 'Kaydet' : 'Güncelle'}
          </button>
        </div>

        {/* Egzersiz seçici modal */}
        {exPickerOpen && (
          <ExercisePickerSheet onPick={addExercise} onClose={() => setExPickerOpen(false)} />
        )}

        {/* Set/tekrar düzenleyici modal */}
        {editingEx && (
          <SetRepEditor
            item={editingEx.item}
            exercise={EXERCISES[editingEx.item.ex]}
            onSave={(newItem) => {
              setDays(days.map((d, i) => {
                if (i !== activeDayIdx) return d
                return {
                  ...d,
                  exercises: d.exercises.map((e, j) => j === editingEx.idx ? newItem : e),
                }
              }))
              setEditingEx(null)
            }}
            onRemove={() => { removeExercise(editingEx.idx); setEditingEx(null) }}
            onClose={() => setEditingEx(null)}
          />
        )}
      </div>
    </div>
  )
}

/* ============================================================
   SET/REP/WEIGHT WHEEL PICKER (FitnessAI tarzı)
   ============================================================ */

const WHEEL_ITEM_H = 56
const WHEEL_VISIBLE = 5
const WHEEL_HEIGHT = WHEEL_ITEM_H * WHEEL_VISIBLE

function WheelColumn({ label, suffix, values, value, onChange, accent = '#4facfe' }) {
  const containerRef = useRef(null)
  const isDragging = useRef(false)
  const startY = useRef(0)
  const startScroll = useRef(0)
  const lastY = useRef(0)
  const lastTime = useRef(0)
  const velocity = useRef(0)
  const didInit = useRef(false)

  const idx = Math.max(0, values.indexOf(value))

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const target = idx * WHEEL_ITEM_H
    if (!didInit.current) {
      el.scrollTop = target
      didInit.current = true
    } else {
      el.scrollTo({ top: target, behavior: 'smooth' })
    }
  }, [idx])

  const snap = () => {
    const el = containerRef.current
    if (!el) return
    const raw = Math.round(el.scrollTop / WHEEL_ITEM_H)
    const clamped = Math.max(0, Math.min(values.length - 1, raw))
    el.scrollTo({ top: clamped * WHEEL_ITEM_H, behavior: 'smooth' })
    onChange(values[clamped])
  }

  const handleScroll = () => {
    if (isDragging.current) return
    const el = containerRef.current
    if (!el) return
    const raw = Math.round(el.scrollTop / WHEEL_ITEM_H)
    const clamped = Math.max(0, Math.min(values.length - 1, raw))
    if (values[clamped] !== value) onChange(values[clamped])
  }

  const onPointerDown = (e) => {
    isDragging.current = true
    startY.current = e.clientY
    startScroll.current = containerRef.current.scrollTop
    lastY.current = e.clientY
    lastTime.current = Date.now()
    velocity.current = 0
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
    if (Math.abs(velocity.current) > 0.5) {
      containerRef.current.scrollBy({ top: velocity.current * 150, behavior: 'smooth' })
      setTimeout(snap, 280)
    } else {
      snap()
    }
  }

  const pad = Math.floor(WHEEL_VISIBLE / 2)

  return (
    <div style={{ flex: 1, position: 'relative', height: WHEEL_HEIGHT, overflow: 'hidden' }}>
      {/* Üst/alt fade */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: WHEEL_ITEM_H * 1.6,
        background: 'linear-gradient(to bottom, var(--bg) 30%, transparent)',
        pointerEvents: 'none', zIndex: 2,
      }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: WHEEL_ITEM_H * 1.6,
        background: 'linear-gradient(to top, var(--bg) 30%, transparent)',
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
          height: WHEEL_HEIGHT, overflowY: 'auto',
          scrollSnapType: 'y mandatory',
          WebkitOverflowScrolling: 'touch',
          touchAction: 'pan-y',
          scrollbarWidth: 'none', msOverflowStyle: 'none',
        }}
      >
        <div style={{ height: WHEEL_ITEM_H * pad }} />
        {values.map((v, i) => {
          const isActive = v === value
          const dist = Math.abs(i - idx)
          const opacity = dist === 0 ? 1 : dist === 1 ? 0.5 : 0.25
          const scale = dist === 0 ? 1 : dist === 1 ? 0.88 : 0.78
          return (
            <div key={v} onClick={() => onChange(v)} style={{
              height: WHEEL_ITEM_H, display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 6, scrollSnapAlign: 'start',
              opacity, transform: `scale(${scale})`,
              transition: 'opacity .2s, transform .2s var(--ease-spring)',
              cursor: 'pointer',
            }}>
              <span style={{
                fontSize: isActive ? 32 : 22, fontWeight: 300,
                color: isActive ? 'var(--ink)' : 'var(--ink3)',
                transition: 'font-size .2s, color .2s',
                fontVariantNumeric: 'tabular-nums',
              }}>{v}</span>
              {suffix && (
                <span style={{
                  fontSize: isActive ? 13 : 11, fontWeight: 600,
                  color: isActive ? 'var(--ink3)' : 'var(--ink3)',
                  letterSpacing: '.5px',
                  marginTop: isActive ? 8 : 5,
                }}>{suffix}</span>
              )}
            </div>
          )
        })}
        <div style={{ height: WHEEL_ITEM_H * pad }} />
      </div>
    </div>
  )
}

function SetRepEditor({ item, exercise, onSave, onRemove, onClose }) {
  const repsAsNum = parseInt(String(item.reps).match(/\d+/)?.[0] || '8', 10)
  const initialWeight = 20

  const [sets, setSets] = useState(item.sets || 3)
  const [reps, setReps] = useState(repsAsNum)
  const [weight, setWeight] = useState(item.weight || initialWeight)

  const gc = GROUP_COLORS[exercise.muscleGroup]

  const SETS_RANGE  = Array.from({ length: 10 }, (_, i) => i + 1)         // 1-10
  const REPS_RANGE  = Array.from({ length: 30 }, (_, i) => i + 1)         // 1-30
  const WEIGHT_RANGE = Array.from({ length: 201 }, (_, i) => i)            // 0-200

  return (
    <div className="fade-in" style={{
      position: 'fixed', inset: 0, zIndex: 130, background: 'rgba(0,0,0,.7)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      maxWidth: 420, margin: '0 auto', backdropFilter: 'blur(6px)',
    }} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{
        background: 'var(--bg)', borderRadius: '24px 24px 0 0', width: '100%',
        paddingBottom: 20, animation: 'slideUp .3s var(--ease-out)',
      }}>
        {/* Renkli üst şerit */}
        <div style={{ height: 5, background: gc?.gradient || 'var(--accent)', borderRadius: '24px 24px 0 0' }} />

        <div style={{ padding: '14px 20px 0' }}>
          <div style={{ width: 40, height: 4, background: 'var(--inp-border)', borderRadius: 2, margin: '0 auto 16px' }} />

          {/* Başlık */}
          <div style={{ textAlign: 'center', marginBottom: 4 }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }}>
              {exercise.name}
            </h3>
          </div>
        </div>

        {/* Üst etiketler */}
        <div style={{
          display: 'flex', padding: '12px 20px 4px',
          fontSize: 11, fontWeight: 700, color: 'var(--ink3)',
          textTransform: 'uppercase', letterSpacing: '.6px',
        }}>
          <div style={{ flex: 1, textAlign: 'center' }}>Set</div>
          <div style={{ flex: 1, textAlign: 'center' }}>Tekrar</div>
          <div style={{ flex: 1, textAlign: 'center' }}>Kg</div>
        </div>

        {/* Wheel pickers */}
        <div style={{ position: 'relative', padding: '0 8px' }}>
          {/* Vurgu çubuğu (orta) */}
          <div style={{
            position: 'absolute',
            top: WHEEL_ITEM_H * 2, left: 8, right: 8,
            height: WHEEL_ITEM_H,
            background: gc ? gc.accent + '14' : 'rgba(102,126,234,.1)',
            borderRadius: 14,
            borderTop: `0.5px solid ${gc?.accent || '#667eea'}30`,
            borderBottom: `0.5px solid ${gc?.accent || '#667eea'}30`,
            pointerEvents: 'none', zIndex: 1,
          }} />

          <div style={{ display: 'flex' }}>
            <WheelColumn label="SETS" suffix="SET" values={SETS_RANGE} value={sets} onChange={setSets} accent={gc?.accent} />
            <WheelColumn label="REPS" suffix="TEKRAR" values={REPS_RANGE} value={reps} onChange={setReps} accent={gc?.accent} />
            <WheelColumn label="KG" suffix="KG" values={WEIGHT_RANGE} value={weight} onChange={setWeight} accent={gc?.accent} />
          </div>
        </div>

        {/* Alt butonlar */}
        <div style={{ padding: '8px 20px 0' }}>
          <button onClick={onRemove} className="btn" style={{
            width: '100%', padding: '14px', borderRadius: 14, border: 'none',
            background: 'transparent', color: '#f5576c',
            fontSize: 15, fontWeight: 600,
            borderTop: '0.5px solid var(--border)',
          }}>
            Kaldır
          </button>
          <button onClick={() => onSave({ ...item, sets, reps: String(reps), weight })} className="btn" style={{
            width: '100%', padding: '14px', borderRadius: 14, border: 'none',
            background: 'transparent',
            color: gc?.accent || 'var(--accent)',
            fontSize: 16, fontWeight: 700,
            borderTop: '0.5px solid var(--border)',
          }}>
            Kaydet
          </button>
        </div>
      </div>
    </div>
  )
}

const miniInp = {
  width: 44, padding: '5px 6px', borderRadius: 8,
  border: '1.5px solid var(--inp-border)', background: 'var(--inp-bg)',
  color: 'var(--ink)', fontSize: 13, fontWeight: 600, textAlign: 'center', outline: 'none',
}

function ExercisePickerSheet({ onPick, onClose }) {
  const [search, setSearch] = useState('')
  const [group, setGroup] = useState('all')
  const filtered = EXERCISE_LIST.filter(ex => {
    if (group !== 'all' && ex.muscleGroup !== group) return false
    if (search && !ex.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 120, background: 'rgba(0,0,0,.6)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      maxWidth: 420, margin: '0 auto',
    }} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{
        background: 'var(--bg)', borderRadius: '24px 24px 0 0', width: '100%',
        padding: '14px 18px 28px', maxHeight: '85vh', display: 'flex', flexDirection: 'column',
        animation: 'slideUp .3s var(--ease-out)',
      }}>
        <div style={{ width: 40, height: 4, background: 'var(--inp-border)', borderRadius: 2, margin: '0 auto 14px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--ink)' }}>Egzersiz Seç</h3>
          <button onClick={onClose} className="btn" style={closeBtnStyle}>
            <X size={15} color="var(--ink)" />
          </button>
        </div>

        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Egzersiz ara..."
          style={{
            width: '100%', padding: '10px 14px', borderRadius: 12,
            border: '1.5px solid var(--inp-border)', background: 'var(--inp-bg)',
            color: 'var(--ink)', fontSize: 14, outline: 'none', marginBottom: 10,
          }}
        />

        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginBottom: 10, paddingBottom: 2, flexShrink: 0 }}>
          {[['all', 'Tümü'], ...Object.entries(MUSCLE_GROUPS).map(([k, g]) => [k, g.label])].map(([k, l]) => (
            <button key={k} onClick={() => setGroup(k)} style={{
              padding: '6px 11px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 600,
              background: k === group ? 'var(--accent)' : 'var(--surface)',
              color: k === group ? '#fff' : 'var(--ink2)',
              border: k === group ? 'none' : '1px solid var(--border)',
              whiteSpace: 'nowrap', flexShrink: 0,
            }}>{l}</button>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filtered.map(ex => {
            const g = MUSCLE_GROUPS[ex.muscleGroup]
            const gc = GROUP_COLORS[ex.muscleGroup]
            return (
              <button key={ex.id} onClick={() => onPick(ex.id)} className="btn" style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                padding: '11px 12px', background: 'transparent', border: 'none',
                borderBottom: '0.5px solid var(--border)', textAlign: 'left',
              }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 10,
                  background: gc?.gradient || 'var(--bg2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <MuscleIcon group={ex.muscleGroup} size={18} color="#fff" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{ex.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink3)' }}>{g?.label} · {EQUIPMENT[ex.equipment]?.label}</div>
                </div>
                <Plus size={16} color="var(--accent)" />
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   EXERCISE MODAL
   ============================================================ */

function ExerciseModal({ ex, onClose }) {
  const ds = DIFF_STYLE[ex.difficulty]
  const eq = EQUIPMENT[ex.equipment]?.label || ''
  const g = MUSCLE_GROUPS[ex.muscleGroup]
  const gc = GROUP_COLORS[ex.muscleGroup]

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,.55)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      maxWidth: 420, margin: '0 auto', backdropFilter: 'blur(4px)',
    }} onClick={(e) => { if (e.target === e.currentTarget) onClose() }} className="fade-in">
      <div style={{
        background: 'var(--bg)', borderRadius: '24px 24px 0 0', width: '100%',
        padding: '0 0 28px', maxHeight: '92vh', overflowY: 'auto',
        animation: 'slideUp .35s var(--ease-out)',
      }}>
        {/* Color header */}
        <div style={{
          height: 6, background: gc?.gradient || 'var(--accent)',
          borderRadius: '24px 24px 0 0',
        }} />
        <div style={{ padding: '14px 18px 0' }}>
          <div style={{ width: 40, height: 4, background: 'var(--inp-border)', borderRadius: 2, margin: '0 auto 14px' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: gc?.accent || 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                {g?.label}
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)', marginTop: 2 }}>{ex.name}</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                <span style={{ padding: '4px 10px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 600, background: ds.bg, color: ds.color }}>
                  {ex.difficulty}
                </span>
                <span style={{ padding: '4px 10px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 600, background: gc?.accent + '1A' || 'var(--bg2)', color: gc?.accent || 'var(--ink2)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Dumbbell size={11} /> {eq}
                </span>
                {ex.defaultRestSec && (
                  <span style={{ padding: '4px 10px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 600, background: 'var(--bg2)', color: 'var(--ink2)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Timer size={11} /> {ex.defaultRestSec}s
                  </span>
                )}
              </div>
            </div>
            <button onClick={onClose} className="btn" style={closeBtnStyle}>
              <X size={15} color="var(--ink)" />
            </button>
          </div>

          {/* Görsel veya kas haritası */}
          {ex.image ? (
            <div style={{ marginTop: 4 }}>
              <SectionLabel>Hareketin detayları</SectionLabel>
              <img src={ex.image} alt={ex.name} style={{
                width: '100%', borderRadius: 16, marginBottom: 12,
                border: '0.5px solid var(--border)',
              }} />
            </div>
          ) : (
            <div style={{ marginTop: 4 }}>
              <SectionLabel>Hangi kasları çalıştırır</SectionLabel>
              <MuscleMap exercise={ex} size="lg" />
            </div>
          )}

          {/* Adımlar */}
          <div style={{ marginTop: 18 }}>
            <SectionLabel>Nasıl yapılır</SectionLabel>
            <div className="stagger">
              {ex.steps.map((s, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, padding: '12px 0',
                  borderBottom: i === ex.steps.length - 1 ? 'none' : '0.5px solid var(--border)',
                }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: 8,
                    background: gc?.gradient || 'var(--accent)', color: '#fff',
                    fontSize: 12, fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)' }}>{s.t}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink2)', marginTop: 3, lineHeight: 1.55 }}>{s.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* İpuçları */}
          <div style={{
            background: gc?.accent + '12' || 'var(--accent-soft)',
            borderRadius: 16, padding: '14px 16px', marginTop: 16,
            border: `1px solid ${gc?.accent + '22' || 'var(--border)'}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: gc?.accent || 'var(--accent)', marginBottom: 10 }}>
              <Lightbulb size={14} /> Önemli ipuçları
            </div>
            {ex.tips.map((t, i) => (
              <div key={i} style={{ fontSize: 13, color: 'var(--ink2)', lineHeight: 1.55, marginBottom: 6, display: 'flex', gap: 8 }}>
                <span style={{ color: gc?.accent || 'var(--accent)', fontWeight: 700 }}>›</span>
                <span style={{ flex: 1 }}>{t}</span>
              </div>
            ))}
          </div>

          <Button variant="primary" style={{ marginTop: 18 }} onClick={onClose}>
            <Check size={14} /> Anladım
          </Button>
        </div>
      </div>
    </div>
  )
}

const closeBtnStyle = {
  width: 34, height: 34, borderRadius: '50%', border: 'none', background: 'var(--bg2)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, flexShrink: 0,
}
