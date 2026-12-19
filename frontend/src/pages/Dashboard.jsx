import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import CountUp from '../components/CountUp.jsx';
import Reveal from '../components/Reveal.jsx';
import { getHistory } from '../api.js';
import { TYPE_META } from '../utils.js';

const FILTERS = [{ id: 'all', label: 'All' }, ...Object.entries(TYPE_META).map(([id, m]) => ({ id, label: m.label }))];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    getHistory().then(setData).catch((e) => setError(e.message));
  }, []);

  const items = data?.items || [];
  const shown = useMemo(() => (filter === 'all' ? items : items.filter((i) => i.type === filter)), [items, filter]);

  const stats = useMemo(() => {
    const total = items.length;
    const count = (v) => items.filter((i) => i.verdict === v).length;
    const avg = total ? Math.round(items.reduce((s, i) => s + i.score, 0) / total) : 0;
    return { total, high: count('high'), medium: count('medium'), low: count('low'), avg };
  }, [items]);

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-head">
          <h1>Your dashboard</h1>
          <p>A summary of the checks you have run recently.</p>
        </div>

        {error && <p className="alert-box"><Icon name="alert" size={18} /> {error}</p>}

        {!data && !error && (
          <div className="stat-cards">
            {[0, 1, 2, 3].map((n) => <div key={n} className="skeleton" />)}
          </div>
        )}

        {data && !data.historyEnabled && (
          <div className="notice glass">
            <Icon name="lock" size={22} />
            <div>
              <h3>History is switched off</h3>
              <p>Add <code>MONGO_URI</code> to <code>backend/.env</code> and restart the backend to save and see your checks here.</p>
            </div>
          </div>
        )}

        {data?.historyEnabled && (
          <>
            <div className="stat-cards">
              <Reveal className="mini glass"><span>Total checks</span><b><CountUp to={stats.total} /></b></Reveal>
              <Reveal className="mini glass bad" delay={80}><span>High risk</span><b><CountUp to={stats.high} /></b></Reveal>
              <Reveal className="mini glass warn" delay={160}><span>Medium risk</span><b><CountUp to={stats.medium} /></b></Reveal>
              <Reveal className="mini glass" delay={240}><span>Average score</span><b><CountUp to={stats.avg} /></b></Reveal>
            </div>

            {stats.total > 0 && (
              <Reveal className="dist glass">
                <h3>Risk split</h3>
                <div className="dist-bar" role="img" aria-label={`${stats.high} high, ${stats.medium} medium, ${stats.low} low`}>
                  <span className="seg bad" style={{ flexGrow: stats.high }} />
                  <span className="seg warn" style={{ flexGrow: stats.medium }} />
                  <span className="seg good" style={{ flexGrow: stats.low }} />
                </div>
                <div className="legend">
                  <span><i className="dot bad" /> High {stats.high}</span>
                  <span><i className="dot warn" /> Medium {stats.medium}</span>
                  <span><i className="dot good" /> Low {stats.low}</span>
                </div>
              </Reveal>
            )}

            <div className="list-head">
              <h3>Recent checks</h3>
              <div className="filters" role="group" aria-label="Filter by type">
                {FILTERS.map((f) => (
                  <button key={f.id} type="button" className={`filter ${filter === f.id ? 'active' : ''}`} onClick={() => setFilter(f.id)}>
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {shown.length === 0 ? (
              <div className="notice glass">
                <Icon name="search" size={22} />
                <div>
                  <h3>Nothing here yet</h3>
                  <p>Run a check in the scanner and it will show up in this list.</p>
                  <Link to="/scanner" className="btn btn-primary">Open scanner</Link>
                </div>
              </div>
            ) : (
              <ul className="hist-list">
                {shown.map((item, i) => (
                  <li key={item.id} className="hist-item glass" style={{ '--i': Math.min(i, 12) }}>
                    <span className={`type-ic v-${item.verdict}`}><Icon name={TYPE_META[item.type]?.icon || 'shield'} size={18} /></span>
                    <div className="hist-body">
                      <p>{item.preview}</p>
                      <small>
                        {TYPE_META[item.type]?.label || 'Check'} · {item.flagCount} warning sign{item.flagCount === 1 ? '' : 's'} ·{' '}
                        {new Date(item.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </small>
                    </div>
                    <span className={`pill v-${item.verdict}`}>{item.score}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  );
}
