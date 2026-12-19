// Calls the optional Python (scikit-learn) service.
// Expected: POST {ML_SERVICE_URL}/predict  body: { text }  ->  { probability: 0..1 }
export async function getMlProbability(text) {
  const url = process.env.ML_SERVICE_URL;
  if (!url) return null;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(`${url.replace(/\/$/, '')}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.probability === 'number' ? data.probability : null;
  } catch (err) {
    console.warn('ML service unavailable:', err.message);
    return null;
  }
}
