import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import { RULES, SCAMS } from '../data.js';

export default function Learn() {
  const [open, setOpen] = useState(0);

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-head">
          <h1>Learn centre</h1>
          <p>The scams we see most in India, how they work and what to do.</p>
        </div>

        <Reveal className="rules glass">
          <h2>Five rules that stop most scams</h2>
          <ul>
            {RULES.map((r, i) => (
              <li key={r} style={{ '--i': i }}><Icon name="check" size={18} /> {r}</li>
            ))}
          </ul>
        </Reveal>

        <div className="learn-grid">
          {SCAMS.map((s, i) => (
            <Reveal key={s.title} className={`learn-card glass c-${s.color} ${open === i ? 'open' : ''}`} delay={(i % 2) * 90}>
              <button type="button" className="learn-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="card-icon"><Icon name={s.icon} size={22} /></span>
                <span className="learn-title">
                  <strong>{s.title}</strong>
                  <small>{s.text}</small>
                </span>
                <Icon name="plus" size={20} className="plus" />
              </button>
              <div className="acc">
                <div>
                  <h4>Warning signs</h4>
                  <ul>
                    {s.signs.map((x) => <li key={x}><Icon name="alert" size={15} /> {x}</li>)}
                  </ul>
                  <h4>What to do</h4>
                  <p className="do"><Icon name="shield" size={16} /> {s.action}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="helpline">
          <div>
            <h2>Already lost money or shared a code?</h2>
            <p>Time matters. Call your bank first, then report it.</p>
          </div>
          <div className="helpline-actions">
            <a className="btn btn-light btn-lg" href="tel:1930"><Icon name="phone" size={18} /> Call 1930</a>
            <a className="btn btn-outline-light btn-lg" href="https://cybercrime.gov.in" target="_blank" rel="noreferrer noopener">cybercrime.gov.in</a>
          </div>
        </Reveal>

        <Reveal className="center-row">
          <Link to="/scanner" className="btn btn-primary btn-lg">Check something now <Icon name="arrow" size={18} /></Link>
        </Reveal>
      </div>
    </section>
  );
}
