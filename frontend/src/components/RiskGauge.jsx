import { useEffect, useState } from 'react';
import { useCountUp } from '../hooks.js';

const ARC = 'M20 115A90 90 0 0 1 200 115';
const LEN = Math.PI * 90;

export default function RiskGauge({ score, verdict }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(false);
    const t = setTimeout(() => setOn(true), 90);
    return () => clearTimeout(t);
  }, [score]);

  const shown = useCountUp(score, on, 1200);
  const filled = on ? (score / 100) * LEN : 0;

  return (
    <div className={`gauge gauge-${verdict}`} role="img" aria-label={`Risk score ${score} out of 100`}>
      <svg viewBox="0 0 220 125">
        <defs>
          <linearGradient id="gaugeGrad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--good)" />
            <stop offset=".55" stopColor="var(--warn)" />
            <stop offset="1" stopColor="var(--bad)" />
          </linearGradient>
        </defs>
        <path d={ARC} className="g-track" />
        <path d={ARC} className="g-fill" strokeDasharray={`${filled} ${LEN}`} />
      </svg>
      <div className="gauge-num">
        <b>{shown}</b>
        <span>/100</span>
      </div>
    </div>
  );
}
