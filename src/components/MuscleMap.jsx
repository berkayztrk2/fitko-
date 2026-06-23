import { MUSCLE_ROLE } from '../data/exercises'

// Anatomik vücut haritası — ön ve arka görünüm.
// active: { part_id: 'primary'|'secondary'|'stabilizer' } eşlemesi.
// Aktif kaslar rollerine göre renklendirilir.

// SVG path tanımları (viewBox 0 0 86 162)
const PARTS = {
  // --- ÖN GÖRÜNÜM ---
  f_head: 'M36,4 Q43,2 50,4 Q56,10 56,16 Q56,24 43,25 Q30,24 30,16 Q30,10 36,4Z',
  f_neck: 'M38,25 L48,25 L49,30 L37,30Z',
  f_trap_l: 'M28,30 Q22,34 20,42 L32,44Z',
  f_trap_r: 'M58,30 Q64,34 66,42 L54,44Z',
  f_chest_l: 'M29,30 Q24,36 25,48 Q31,52 42,49 L42,30Z',
  f_chest_r: 'M57,30 Q62,36 61,48 Q55,52 44,49 L44,30Z',
  f_delt_l: 'M21,32 Q15,38 16,48 L24,46 Q23,38 28,32Z',
  f_delt_r: 'M65,32 Q71,38 70,48 L62,46 Q63,38 58,32Z',
  f_bicep_l: 'M16,48 Q11,56 13,66 L22,64 Q20,56 23,48Z',
  f_bicep_r: 'M70,48 Q75,56 73,66 L64,64 Q67,56 63,48Z',
  f_tri_l: 'M17,50 Q12,60 14,68 L21,66 Q19,57 23,52Z',
  f_tri_r: 'M69,50 Q74,60 72,68 L65,66 Q67,57 63,52Z',
  f_fgarm_l: 'M13,66 Q9,76 11,86 L20,84 Q18,74 21,66Z',
  f_fgarm_r: 'M73,66 Q77,76 75,86 L66,84 Q68,74 65,66Z',
  f_chest_line: null,
  f_core: 'M30,49 Q30,66 31,74 L55,74 Q56,66 56,49Z',
  f_oblq_l: 'M26,52 Q23,62 24,72 L31,70 Q30,62 30,52Z',
  f_oblq_r: 'M60,52 Q63,62 62,72 L55,70 Q56,62 56,52Z',
  f_hip: 'M30,74 L56,74 L57,84 L29,84Z',
  f_addc: 'M36,84 Q33,96 35,108 L43,106 Q41,96 43,84Z',
  f_quad_l: 'M29,84 Q24,98 26,116 Q32,122 40,119 L41,84Z',
  f_quad_r: 'M57,84 Q62,98 60,116 Q54,122 46,119 L45,84Z',
  f_kn_l: 'M27,116 Q26,124 28,130 L40,130 L40,116Z',
  f_kn_r: 'M59,116 Q60,124 58,130 L46,130 L46,116Z',
  f_shin_l: 'M28,130 Q26,142 28,154 L38,154 L39,130Z',
  f_shin_r: 'M58,130 Q60,142 58,154 L48,154 L47,130Z',
  f_foot_l: 'M28,154 Q24,158 26,162 L40,162 L40,154Z',
  f_foot_r: 'M58,154 Q62,158 60,162 L46,162 L46,154Z',

  // --- ARKA GÖRÜNÜM ---
  b_head: 'M36,4 Q43,2 50,4 Q56,10 56,16 Q56,24 43,25 Q30,24 30,16 Q30,10 36,4Z',
  b_neck: 'M38,25 L48,25 L49,30 L37,30Z',
  b_trap: 'M22,30 Q43,24 64,30 Q58,42 43,46 Q28,42 22,30Z',
  b_delt_l: 'M18,32 Q12,38 14,50 L22,48 Q21,40 26,32Z',
  b_delt_r: 'M68,32 Q74,38 72,50 L64,48 Q65,40 60,32Z',
  b_tri_l: 'M14,50 Q9,60 11,70 L20,68 Q18,58 21,50Z',
  b_tri_r: 'M72,50 Q77,60 75,70 L66,68 Q68,58 65,50Z',
  b_fgarm_l: 'M11,70 Q7,80 9,90 L18,88 Q16,78 19,70Z',
  b_fgarm_r: 'M75,70 Q79,80 77,90 L68,88 Q70,78 67,70Z',
  b_lat_l: 'M22,44 Q14,54 16,68 Q20,72 27,70 L28,56 Q25,50 26,44Z',
  b_lat_r: 'M64,44 Q72,54 70,68 Q66,72 59,70 L58,56 Q61,50 60,44Z',
  b_mid_bk: 'M28,44 Q28,60 29,70 L57,70 Q58,60 58,44Z',
  b_lo_bk: 'M30,70 Q30,82 31,90 L55,90 Q56,82 56,70Z',
  b_erect: 'M40,44 Q39,70 39,90 L47,90 Q47,70 46,44Z',
  b_glute: 'M27,90 Q22,104 25,118 Q34,126 43,123 Q52,126 61,118 Q64,104 59,90Z',
  b_ham_l: 'M27,118 Q22,132 24,148 Q30,154 38,151 L40,118Z',
  b_ham_r: 'M59,118 Q64,132 62,148 Q56,154 48,151 L46,118Z',
  b_calf_l: 'M24,148 Q21,156 23,162 L38,162 L38,148Z',
  b_calf_r: 'M62,148 Q65,156 63,162 L48,162 L48,148Z',
}

const FRONT_BASE = [
  'f_head', 'f_neck', 'f_trap_l', 'f_trap_r', 'f_chest_l', 'f_chest_r',
  'f_delt_l', 'f_delt_r', 'f_bicep_l', 'f_bicep_r', 'f_tri_l', 'f_tri_r',
  'f_fgarm_l', 'f_fgarm_r', 'f_core', 'f_oblq_l', 'f_oblq_r', 'f_hip',
  'f_addc', 'f_quad_l', 'f_quad_r', 'f_kn_l', 'f_kn_r',
  'f_shin_l', 'f_shin_r', 'f_foot_l', 'f_foot_r',
]

const BACK_BASE = [
  'b_head', 'b_neck', 'b_trap', 'b_delt_l', 'b_delt_r', 'b_tri_l', 'b_tri_r',
  'b_fgarm_l', 'b_fgarm_r', 'b_lat_l', 'b_lat_r', 'b_mid_bk', 'b_lo_bk',
  'b_erect', 'b_glute', 'b_ham_l', 'b_ham_r', 'b_calf_l', 'b_calf_r',
]

function BodyView({ base, active, label, size = 'md' }) {
  const dims = size === 'lg'
    ? { svgW: 140, svgH: 264, padding: 10 }
    : { svgW: 86, svgH: 162, padding: 6 }

  return (
    <div style={{ flex: 1 }}>
      <div style={{
        fontSize: 10, fontWeight: 500, color: 'var(--ink3)', textAlign: 'center',
        textTransform: 'uppercase', letterSpacing: '.4px', marginBottom: 8,
      }}>{label}</div>
      <div style={{
        background: 'var(--surface2)', borderRadius: 'var(--r-md)', padding: dims.padding,
        display: 'flex', justifyContent: 'center', alignItems: 'center',
      }}>
        <svg width={dims.svgW} height={dims.svgH} viewBox="0 0 86 162" style={{ display: 'block' }}
          role="img" aria-label={`${label} kas haritası`}>
          {/* Taban vücut */}
          {base.map((k) => (
            <path key={k} d={PARTS[k]} fill="var(--skin)"
              stroke="var(--skin-stroke)" strokeWidth="0.6" />
          ))}
          {/* Aktif kaslar — glow halkası ile */}
          {Object.entries(active).map(([k, role]) => {
            if (!PARTS[k]) return null
            const color = MUSCLE_ROLE[role]?.color || '#888'
            return (
              <path key={`a-${k}`} d={PARTS[k]} fill={color}
                opacity={role === 'primary' ? 0.95 : role === 'secondary' ? 0.85 : 0.6}
                stroke="rgba(0,0,0,0.2)" strokeWidth="0.5">
                <animate attributeName="opacity"
                  values={role === 'primary' ? '0.6;0.95;0.6' : '0.4;0.75;0.4'}
                  dur="2.4s" repeatCount="indefinite" />
              </path>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

export default function MuscleMap({ exercise, showLegend = true, size = 'md' }) {
  const front = exercise.front || {}
  const back = exercise.back || {}

  return (
    <div>
      <div style={{ display: 'flex', gap: size === 'lg' ? 14 : 10, alignItems: 'flex-start' }}>
        <BodyView base={FRONT_BASE} active={front} label="Ön" size={size} />
        <BodyView base={BACK_BASE} active={back} label="Arka" size={size} />
      </div>

      {/* Legend (kas isimleri) */}
      {showLegend && exercise.legend && (
        <div style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {exercise.legend.map((l, i) => (
              <span key={i} style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '5px 10px', borderRadius: 'var(--r-pill)',
                background: MUSCLE_ROLE[l.role].color + '1A',
                fontSize: 11, color: 'var(--ink2)', fontWeight: 500,
              }}>
                <span style={{
                  width: 7, height: 7, borderRadius: '50%',
                  background: MUSCLE_ROLE[l.role].color,
                }} />
                {l.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Renk açıklaması */}
      <div style={{
        marginTop: 12, paddingTop: 12, borderTop: '0.5px solid var(--border)',
        display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center',
      }}>
        {Object.entries(MUSCLE_ROLE).map(([key, r]) => (
          <span key={key} style={{
            fontSize: 11, color: 'var(--ink2)', display: 'flex', alignItems: 'center', gap: 5,
          }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: r.color, display: 'inline-block' }} />
            {r.label}
          </span>
        ))}
      </div>
    </div>
  )
}
