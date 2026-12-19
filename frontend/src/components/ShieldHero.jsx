import Icon from './Icon.jsx';

const CHIPS = [
  { text: 'Registration fee asked', bad: true, cls: 'c1' },
  { text: 'Hiring on WhatsApp', bad: true, cls: 'c2' },
  { text: 'Official careers page', bad: false, cls: 'c3' },
  { text: 'Aadhaar requested', bad: true, cls: 'c4' },
  { text: 'Uses https', bad: false, cls: 'c5' },
];

export default function ShieldHero() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="ring r1" />
      <div className="ring r2" />
      <div className="ring r3" />

      <div className="shield-core">
        <svg viewBox="0 0 200 220" className="shield-svg">
          <defs>
            <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7c5cff" />
              <stop offset=".55" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#ff5ea8" />
            </linearGradient>
            <clipPath id="shieldClip">
              <path d="M100 12l78 28v58c0 52-34 90-78 110C56 188 22 150 22 98V40l78-28z" />
            </clipPath>
          </defs>
          <path d="M100 12l78 28v58c0 52-34 90-78 110C56 188 22 150 22 98V40l78-28z" fill="url(#shieldGrad)" opacity=".18" />
          <path d="M100 12l78 28v58c0 52-34 90-78 110C56 188 22 150 22 98V40l78-28z" fill="none" stroke="url(#shieldGrad)" strokeWidth="4" />
          <g clipPath="url(#shieldClip)">
            <rect className="scan-beam" x="0" y="0" width="200" height="26" fill="url(#shieldGrad)" opacity=".35" />
          </g>
          <path className="check-draw" d="M66 108l24 24 46-52" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {CHIPS.map((c) => (
        <div key={c.text} className={`chip ${c.cls} ${c.bad ? 'bad' : 'good'}`}>
          <Icon name={c.bad ? 'alert' : 'check'} size={16} />
          {c.text}
        </div>
      ))}
    </div>
  );
}
