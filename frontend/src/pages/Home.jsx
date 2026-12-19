import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import CountUp from '../components/CountUp.jsx';
import ShieldHero from '../components/ShieldHero.jsx';
import { FAQ, FEATURES, MARQUEE, SCAMS, STEPS } from '../data.js';
import { guessType } from '../utils.js';

export default function Home() {
  const navigate = useNavigate();
  const [text, setText] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  function quickCheck(e) {
    e.preventDefault();
    if (text.trim().length < 4) return;
    navigate('/scanner', { state: { text: text.trim(), type: guessType(text) } });
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="badge">
              <i className="live-dot" /> Job, SMS and link scam detection
            </span>
            <h1>
              Spot the scam <br />
              <span className="grad-text">before it spots you.</span>
            </h1>
            <p className="hero-sub">
              Paste a job offer, a suspicious message or a link. ScamShield checks it against real
              scam patterns and tells you, in plain words, how risky it is and what to do.
            </p>

            <form className="quick glass" onSubmit={quickCheck}>
              <label htmlFor="quick-text" className="sr-only">
                Paste a job offer, message or link
              </label>
              <textarea
                id="quick-text"
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste a job offer, SMS, email or link here…"
              />
              <div className="quick-row">
                <span className="muted small">We pick the right checker for you.</span>
                <button type="submit" className="btn btn-primary" disabled={text.trim().length < 4}>
                  Check it <Icon name="arrow" size={18} />
                </button>
              </div>
            </form>

            <ul className="trust-row">
              <li><Icon name="bolt" size={16} /> Results in seconds</li>
              <li><Icon name="lock" size={16} /> No sign-up needed</li>
              <li><Icon name="shield" size={16} /> 3 detectors in one</li>
            </ul>
          </div>

          <ShieldHero />
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="tag">
              <Icon name="alert" size={14} /> {t}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container stats">
          <Reveal className="stat glass"><b><CountUp to={35} suffix="+" /></b><span>scam signals checked</span></Reveal>
          <Reveal className="stat glass" delay={80}><b><CountUp to={3} /></b><span>detectors: job, message, link</span></Reveal>
          <Reveal className="stat glass" delay={160}><b><CountUp to={100} suffix="%" /></b><span>free to use</span></Reveal>
          <Reveal className="stat glass" delay={240}><b><CountUp to={0} /></b><span>sign-ups required</span></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2>How it works</h2>
            <p>Three steps. No technical knowledge needed.</p>
          </Reveal>
          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} className="step glass" delay={i * 120}>
                <span className="step-n">{i + 1}</span>
                <span className="step-icon"><Icon name={s.icon} size={26} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2>Everything you need to stay safe</h2>
            <p>One tool for the scams that reach your phone and inbox every day.</p>
          </Reveal>
          <div className="grid-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} className={`card glass c-${f.color}`} delay={(i % 3) * 100}>
                <span className="card-icon"><Icon name={f.icon} size={24} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <h2>Scams going around right now</h2>
            <p>Learn the pattern once and you will recognise it everywhere.</p>
          </Reveal>
          <div className="grid-4">
            {SCAMS.slice(0, 4).map((s, i) => (
              <Reveal key={s.title} className={`card glass c-${s.color}`} delay={i * 90}>
                <span className="card-icon"><Icon name={s.icon} size={22} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="center-row">
            <Link to="/learn" className="btn btn-ghost">
              See all scam types <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <Reveal className="section-head">
            <h2>Questions people ask</h2>
          </Reveal>
          <div className="faq">
            {FAQ.map((f, i) => (
              <Reveal key={f.q} className={`faq-item glass ${openFaq === i ? 'open' : ''}`} delay={i * 70}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  {f.q}
                  <Icon name="plus" size={20} />
                </button>
                <div className="acc"><div><p>{f.a}</p></div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="cta">
            <h2>Got a message that feels off?</h2>
            <p>Check it now. It takes a few seconds and could save you your money.</p>
            <Link to="/scanner" className="btn btn-light btn-lg">
              Open the scanner <Icon name="arrow" size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
