const BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new Error('Cannot reach the server. It may be waking up, please try again in a minute.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed. Please try again.');
  return data;
}

export const scan = (type, text) =>
  request(`/api/scan/${type}`, { method: 'POST', body: JSON.stringify({ text }) });

export const getHistory = () => request('/api/scan/history');
export const getMeta = () => request('/api/scan/meta');