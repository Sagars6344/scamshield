import mongoose from 'mongoose';
import Scan from '../models/Scan.js';
import { analyzeWithRules, verdictFromScore } from '../services/ruleEngine.js';
import { analyzeMessage } from '../services/messageEngine.js';
import { analyzeUrl } from '../services/urlEngine.js';
import { getMlProbability } from '../services/mlClient.js';
import { explain } from '../services/explainer.js';

const dbReady = () => mongoose.connection.readyState === 1;

const ANALYZERS = {
  job: analyzeWithRules,
  message: analyzeMessage,
  url: analyzeUrl,
};

const LIMITS = {
  job: { min: 20, max: 20000, minMsg: 'Paste the full job message (at least 20 characters).' },
  message: { min: 10, max: 5000, minMsg: 'Paste the full message (at least 10 characters).' },
  url: { min: 4, max: 2000, minMsg: 'Paste a link to check.' },
};

function makeScanHandler(type) {
  return async function handler(req, res, next) {
    try {
      const text = String(req.body?.text || '').trim();
      const limit = LIMITS[type];

      if (text.length < limit.min) return res.status(400).json({ error: limit.minMsg });
      if (text.length > limit.max) {
        return res.status(400).json({ error: `Text is too long. Keep it under ${limit.max} characters.` });
      }

      const { score: ruleScore, flags } = ANALYZERS[type](text);

      // The optional ML model is trained on job postings, so it only applies to job scans.
      const mlProbability = type === 'job' ? await getMlProbability(text) : null;
      const score =
        mlProbability === null
        ? ruleScore
        : Math.max(ruleScore, Math.round(ruleScore * 0.5 + mlProbability * 100 * 0.5));

      const verdict = verdictFromScore(score);
      const explanation = await explain({ type, text, verdict, score, flags });
      const result = { type, score, verdict, flags, mlProbability, explanation };

      let id = null;
      if (dbReady()) {
        const saved = await Scan.create({ inputText: text, ...result });
        id = saved._id;
      }

      res.json({ id, ...result });
    } catch (err) {
      next(err);
    }
  };
}

export const scanJob = makeScanHandler('job');
export const scanMessage = makeScanHandler('message');
export const scanUrl = makeScanHandler('url');

export async function getHistory(req, res, next) {
  try {
    if (!dbReady()) return res.json({ items: [], historyEnabled: false });

    const items = await Scan.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .select('type score verdict flags createdAt inputText');

    res.json({
      historyEnabled: true,
      items: items.map((s) => ({
        id: s._id,
        type: s.type || 'job',
        score: s.score,
        verdict: s.verdict,
        flagCount: s.flags.length,
        preview: s.inputText.slice(0, 110),
        createdAt: s.createdAt,
      })),
    });
  } catch (err) {
    next(err);
  }
}
