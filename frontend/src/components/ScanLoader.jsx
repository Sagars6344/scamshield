import { useEffect, useState } from 'react';

const MESSAGES = [
  'Reading what you pasted…',
  'Matching known scam patterns…',
  'Weighing the warning signs…',
  'Writing your result…',
];

export default function ScanLoader() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => Math.min(n + 1, MESSAGES.length - 1)), 650);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="radar">
        <span className="radar-ring a" />
        <span className="radar-ring b" />
        <span className="radar-ring c" />
        <span className="radar-sweep" />
        <span className="radar-dot d1" />
        <span className="radar-dot d2" />
        <span className="radar-dot d3" />
      </div>
      <p key={i} className="loader-msg">
        {MESSAGES[i]}
      </p>
    </div>
  );
}
