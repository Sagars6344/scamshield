import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="ScamShield home">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c5cff" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path d="M16 3l11 4v8c0 6.200-4.400 11.300-11 14C9.400 26.300 5 21.200 5 15V7l11-4z" fill="url(#logoGrad)" />
        <path d="M11 16l3.500 3.500L21.500 12" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>ScamShield</span>
    </Link>
  );
}
