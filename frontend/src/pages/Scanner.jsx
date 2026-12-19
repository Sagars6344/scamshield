import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import ScanLoader from '../components/ScanLoader.jsx';
import ScanResult from '../components/ScanResult.jsx';
import { scan } from '../api.js';
import { SAMPLES } from '../data.js';
import { delay } from '../utils.js';

const TABS = [
  {
    id: 'job', label: 'Job offer', icon: 'briefcase', min: 20,
    title: 'Check a job offer',
    placeholder: 'Paste the full job message, email or posting, including emails and links.',
  },
  {
    id: 'message', label: 'SMS / Email', icon: 'message', min: 10,
    title: 'Check a message',
    placeholder: 'Paste the SMS, WhatsApp or email text you received.',
  },
  {
    id: 'url', label: 'Link', icon: 'link', min: 4,
    title: 'Check a link',
    placeholder: 'Paste the link, for example https://example.com/login',
  },
];

export default function Scanner() {
  const location = useLocation();
  const initial = location.state || {};
  const [type, setType] = useState(initial.type || 'job');
  const [texts, setTexts] = useState({ job: '', message: '', url: '', [initial.type || 'job']: initial.text || '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const autoRan = useRef(false);

  const tab = TABS.find((t) => t.id === type);
  const index = TABS.findIndex((t) => t.id === type);
  const text = texts[type];
  const ready = text.trim().length >= tab.min;

  async function run(kind, value) {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const [data] = await Promise.all([scan(kind, value), delay(1500)]);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Auto-run when the visitor arrives from the home page quick check.
  useEffect(() => {
    if (autoRan.current) return;
    if (initial.text && initial.type) {
      autoRan.current = true;
      run(initial.type, initial.text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submit(e) {
    e.preventDefault();
    if (ready && !loading) run(type, text);
  }

  const setText = (value) => setTexts((prev) => ({ ...prev, [type]: value }));

  function switchTab(id) {
    if (loading) return;
    setType(id);
    setResult(null);
    setError('');
  }

  function reset() {
    setResult(null);
    setError('');
    setText('');
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-head">
          <h1>Scam scanner</h1>
          <p>Pick what you want to check, paste it in and get a verdict with reasons.</p>
        </div>

        <div className="scan-layout">
          <div className="scan-col">
            <div className="tabs glass" role="tablist" aria-label="What do you want to check?" style={{ '--i': index }}>
              <span className="tab-ind" />
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={t.id === type}
                  className={`tab ${t.id === type ? 'active' : ''}`}
                  onClick={() => switchTab(t.id)}
                >
                  <Icon name={t.icon} size={18} />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            <form className="input-card glass" onSubmit={submit}>
              <label htmlFor="scan-input">{tab.title}</label>
              {type === 'url' ? (
                <input
                  id="scan-input"
                  className="field"
                  type="text"
                  inputMode="url"
                  autoComplete="off"
                  spellCheck="false"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={tab.placeholder}
                />
              ) : (
                <textarea
                  id="scan-input"
                  className="field"
                  rows={9}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={tab.placeholder}
                />
              )}

              <div className="input-foot">
                <span className="muted small">
                  {type === 'url'
                    ? 'The link is analysed, never opened.'
                    : `${text.length} characters. Do not paste OTPs or card numbers.`}
                </span>
              </div>

              <div className="input-actions">
                <button type="submit" className="btn btn-primary btn-lg" disabled={!ready || loading}>
                  {loading ? 'Checking…' : 'Check now'}
                  {!loading && <Icon name="search" size={18} />}
                </button>
                <button type="button" className="btn btn-ghost" disabled={loading} onClick={() => setText(SAMPLES[type])}>
                  Try a sample scam
                </button>
              </div>

              {error && (
                <p className="alert-box" role="alert">
                  <Icon name="alert" size={18} /> {error}
                </p>
              )}
            </form>
          </div>

          <div className="result-col" aria-live="polite">
            {loading ? (
              <div className="glass result-shell"><ScanLoader /></div>
            ) : result ? (
              <ScanResult key={result.id || `${result.score}-${result.flags.length}`} result={result} onReset={reset} />
            ) : (
              <div className="glass result-shell empty-state">
                <span className="empty-orb"><Icon name="shield" size={34} /></span>
                <h2>Your result appears here</h2>
                <p>Paste something on the left and press “Check now”. You will see a risk score, the warning signs and what to do next.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
