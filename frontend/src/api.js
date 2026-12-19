async function request(path, options) {
  let res;
  try {
    res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running on port 5000.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed. Please try again.');
  return data;
}

export const scan = (type, text) =>
  request(`/api/scan/${type}`, { method: 'POST', body: JSON.stringify({ text }) });

export const getHistory = () => request('/api/scan/history');
