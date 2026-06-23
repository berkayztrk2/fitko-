// Makro besin ilerleme çubuğu
export default function MacroBar({ label, current, target, color, unit = 'g' }) {
  const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        fontSize: 11, marginBottom: 3,
      }}>
        <span style={{ color, fontWeight: 500 }}>{label}</span>
        <span style={{ color: 'var(--ink)', fontWeight: 500 }}>
          {Math.round(current)} / {target}{unit}
        </span>
      </div>
      <div style={{
        height: 5, background: 'var(--surface2)',
        borderRadius: 3, overflow: 'hidden',
      }}>
        <div style={{
          height: 5, borderRadius: 3, background: color,
          width: `${pct}%`, transition: 'width .9s ease',
        }} />
      </div>
    </div>
  )
}
