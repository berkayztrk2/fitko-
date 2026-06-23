// Dairesel kalori ilerleme göstergesi
export default function CalorieRing({ consumed, target, size = 96, stroke = 8 }) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const pct = target > 0 ? Math.min(1, consumed / target) : 0
  const offset = circumference * (1 - pct)
  const center = size / 2

  return (
    <div style={{ position: 'relative', flexShrink: 0, width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={center} cy={center} r={radius} fill="none"
          stroke="var(--ring-track)" strokeWidth={stroke} />
        <circle cx={center} cy={center} r={radius} fill="none"
          stroke="var(--accent)" strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          transform={`rotate(-90 ${center} ${center})`}
          style={{ transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)', textAlign: 'center',
      }}>
        <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--accent)' }}>
          {Math.round(pct * 100)}%
        </div>
      </div>
    </div>
  )
}
