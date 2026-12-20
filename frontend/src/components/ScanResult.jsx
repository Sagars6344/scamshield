import { useState } from 'react';
import Icon from './Icon.jsx';
import RiskGauge from './RiskGauge.jsx';
import { NEXT_STEPS, TYPE_META, VERDICT_TITLE } from '../utils.js';

export default function ScanResult({ result, onReset }) {
  const [copied, setCopied] = useState(false);

  async function copySummary() {
    const lines = [
      `ScamShield result (${TYPE_META[result.type]?.label || 'Check'})`,
      `Risk: ${result.score}/100 (${result.verdict})`,
      result.explanation,
      ...result.flags.map((f) => `- ${f.label}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={`result glass v-${result.verdict}`}>
      <RiskGauge score={result.score} verdict={result.verdict} />
      <h2 className="result-title">{VERDICT_TITLE[result.verdict]}</h2>
      <p className="result-text">{result.explanation}</p>
      {result.mlProbability != null && (
        <p className="ml-chip">
        <Icon name="bolt" size={14} /> ML model confidence: {Math.round(result.mlProbability * 100)}% scam
        </p>
      )}

      <h3>Warning signs found ({result.flags.length})</h3>
      {result.flags.length === 0 ? (
        <p className="muted">No known scam patterns matched.</p>
      ) : (
        <ul className="flag-list">
          {result.flags.map((f, i) => (
            <li key={f.id} className="flag" style={{ '--i': i }}>
              <span className="flag-icon">
                <Icon name="alert" size={16} />
              </span>
              <div>
                <strong>{f.label}</strong>
                <span>{f.detail}</span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <h3>What to do next</h3>
      <ul className="next-list">
        {NEXT_STEPS[result.verdict].map((s, i) => (
          <li key={s} style={{ '--i': i + result.flags.length }}>
            <Icon name="check" size={16} />
            {s}
          </li>
        ))}
      </ul>

      <div className="result-actions">
        <button type="button" className="btn btn-ghost" onClick={copySummary}>
          <Icon name={copied ? 'check' : 'copy'} size={16} />
          {copied ? 'Copied' : 'Copy summary'}
        </button>
        <button type="button" className="btn btn-ghost" onClick={onReset}>
          <Icon name="refresh" size={16} />
          Check another
        </button>
      </div>
    </div>
  );
}
