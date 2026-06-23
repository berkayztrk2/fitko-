// Animasyonlu hareket gösterimi — çöp adam SVG'leri.
// CSS keyframe animasyonları ile her egzersiz tipi için döngüsel hareket.

const STROKE = 'var(--ink)'

const FIGURES = {
  squat: (
    <svg viewBox="0 0 100 130" width="90" height="118" role="img" aria-label="Squat hareketi animasyonu">
      <style>{`@keyframes sqMove{0%,100%{transform:translateY(0)}50%{transform:translateY(18px)}}.sq-g{animation:sqMove 2s ease-in-out infinite;transform-origin:50px 60px}`}</style>
      <g className="sq-g" stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <circle cx="50" cy="16" r="9" fill={STROKE} />
        <line x1="50" y1="25" x2="50" y2="68" />
        <line x1="32" y1="44" x2="68" y2="44" />
        <line x1="50" y1="68" x2="33" y2="108" />
        <line x1="50" y1="68" x2="67" y2="108" />
        <line x1="33" y1="108" x2="30" y2="126" />
        <line x1="67" y1="108" x2="70" y2="126" />
      </g>
    </svg>
  ),

  bench: (
    <svg viewBox="0 0 140 100" width="130" height="92" role="img" aria-label="Bench press animasyonu">
      <style>{`@keyframes bpMove{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}.bp-g{animation:bpMove 2s ease-in-out infinite;transform-origin:70px 40px}`}</style>
      <rect x="20" y="68" width="100" height="8" rx="3" fill="var(--border)" />
      <line x1="28" y1="76" x2="28" y2="90" stroke="var(--border)" strokeWidth="3" />
      <line x1="112" y1="76" x2="112" y2="90" stroke="var(--border)" strokeWidth="3" />
      <g className="bp-g" stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <circle cx="28" cy="32" r="8" fill={STROKE} />
        <line x1="28" y1="40" x2="70" y2="55" />
        <line x1="70" y1="55" x2="112" y2="45" />
        <line x1="20" y1="47" x2="20" y2="68" />
        <line x1="112" y1="45" x2="116" y2="68" />
        <line x1="28" y1="14" x2="112" y2="14" />
      </g>
    </svg>
  ),

  deadlift: (
    <svg viewBox="0 0 100 150" width="90" height="135" role="img" aria-label="Deadlift animasyonu">
      <style>{`@keyframes dlMove{0%,100%{transform:rotate(0deg)}50%{transform:rotate(28deg)}}.dl-g{animation:dlMove 2.2s ease-in-out infinite;transform-origin:50px 120px}`}</style>
      <g className="dl-g" stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <circle cx="50" cy="22" r="9" fill={STROKE} />
        <line x1="50" y1="31" x2="50" y2="80" />
        <line x1="30" y1="52" x2="70" y2="52" />
        <line x1="50" y1="80" x2="35" y2="120" />
        <line x1="50" y1="80" x2="65" y2="120" />
        <line x1="35" y1="120" x2="33" y2="140" />
        <line x1="65" y1="120" x2="67" y2="140" />
      </g>
    </svg>
  ),

  pullup: (
    <svg viewBox="0 0 100 160" width="90" height="148" role="img" aria-label="Pull-up animasyonu">
      <style>{`@keyframes puMove{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}.pu-g{animation:puMove 2s ease-in-out infinite}`}</style>
      <rect x="10" y="8" width="80" height="7" rx="3" fill={STROKE} />
      <g className="pu-g" stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <line x1="38" y1="15" x2="38" y2="32" />
        <line x1="62" y1="15" x2="62" y2="32" />
        <circle cx="50" cy="42" r="9" fill={STROKE} />
        <line x1="50" y1="51" x2="50" y2="96" />
        <line x1="32" y1="66" x2="50" y2="55" />
        <line x1="68" y1="66" x2="50" y2="55" />
        <line x1="50" y1="96" x2="38" y2="135" />
        <line x1="50" y1="96" x2="62" y2="135" />
      </g>
    </svg>
  ),

  ohp: (
    <svg viewBox="0 0 100 140" width="90" height="128" role="img" aria-label="Military press animasyonu">
      <style>{`@keyframes ohpMove{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}.ohp-arms{animation:ohpMove 2s ease-in-out infinite;transform-origin:50px 50px}`}</style>
      <g stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <circle cx="50" cy="20" r="9" fill={STROKE} />
        <line x1="50" y1="29" x2="50" y2="80" />
        <line x1="50" y1="80" x2="35" y2="120" />
        <line x1="50" y1="80" x2="65" y2="120" />
        <line x1="35" y1="120" x2="33" y2="138" />
        <line x1="65" y1="120" x2="67" y2="138" />
      </g>
      <g className="ohp-arms" stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <line x1="50" y1="40" x2="32" y2="28" />
        <line x1="50" y1="40" x2="68" y2="28" />
        <line x1="22" y1="22" x2="78" y2="22" />
      </g>
    </svg>
  ),

  rdl: (
    <svg viewBox="0 0 100 140" width="90" height="128" role="img" aria-label="Romanian deadlift animasyonu">
      <style>{`@keyframes rdlMove{0%,100%{transform:rotate(0deg)}50%{transform:rotate(34deg)}}.rdl-g{animation:rdlMove 2.4s ease-in-out infinite;transform-origin:50px 100px}`}</style>
      <g className="rdl-g" stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <circle cx="50" cy="18" r="9" fill={STROKE} />
        <line x1="50" y1="27" x2="50" y2="72" />
        <line x1="32" y1="48" x2="68" y2="48" />
        <line x1="50" y1="72" x2="38" y2="108" />
        <line x1="50" y1="72" x2="62" y2="108" />
        <line x1="38" y1="108" x2="36" y2="128" />
        <line x1="62" y1="108" x2="64" y2="128" />
      </g>
    </svg>
  ),

  pushup: (
    <svg viewBox="0 0 160 90" width="140" height="78" role="img" aria-label="Şınav animasyonu">
      <style>{`@keyframes puwMove{0%,100%{transform:translateY(0)}50%{transform:translateY(12px)}}.puw-g{animation:puwMove 1.8s ease-in-out infinite}`}</style>
      <line x1="10" y1="78" x2="150" y2="78" stroke="var(--border)" strokeWidth="2" />
      <g className="puw-g" stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <circle cx="30" cy="38" r="8" fill={STROKE} />
        <line x1="30" y1="46" x2="100" y2="56" />
        <line x1="100" y1="56" x2="140" y2="60" />
        <line x1="40" y1="50" x2="40" y2="76" />
        <line x1="100" y1="56" x2="100" y2="76" />
      </g>
    </svg>
  ),

  curl: (
    <svg viewBox="0 0 100 140" width="90" height="128" role="img" aria-label="Barbell curl animasyonu">
      <style>{`@keyframes curlMove{0%,100%{transform:rotate(0deg)}50%{transform:rotate(-55deg)}}.curl-arm{animation:curlMove 1.8s ease-in-out infinite;transform-origin:65px 72px}`}</style>
      <g stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <circle cx="50" cy="18" r="9" fill={STROKE} />
        <line x1="50" y1="27" x2="50" y2="80" />
        <line x1="50" y1="80" x2="35" y2="120" />
        <line x1="50" y1="80" x2="65" y2="120" />
        <line x1="35" y1="120" x2="33" y2="138" />
        <line x1="65" y1="120" x2="67" y2="138" />
        <line x1="50" y1="50" x2="32" y2="64" />
      </g>
      <g className="curl-arm" stroke={STROKE} strokeWidth="3" fill="none" strokeLinecap="round">
        <line x1="65" y1="72" x2="90" y2="82" />
        <line x1="90" y1="82" x2="93" y2="108" />
      </g>
    </svg>
  ),
}

export default function ExerciseFigure({ animation }) {
  const fig = FIGURES[animation] || FIGURES.squat
  return (
    <div style={{
      width: '100%', height: 150, background: 'var(--surface2)',
      borderRadius: 'var(--r-md)', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
    }}>
      {fig}
    </div>
  )
}
