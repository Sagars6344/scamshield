// Structural link analysis. It never visits the site; it only reads the URL itself.
const SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'cutt.ly', 'rb.gy', 'is.gd', 'shorturl.at', 'wa.me', 'goo.gl', 'ow.ly'];
const RISKY_TLDS = ['xyz', 'top', 'click', 'work', 'loan', 'gq', 'tk', 'ml', 'cf', 'ga', 'zip', 'country', 'icu', 'buzz', 'rest', 'support', 'live', 'vip', 'monster'];
const KEYWORDS = ['login', 'signin', 'verify', 'update', 'secure', 'account', 'wallet', 'bonus', 'kyc', 'claim', 'refund', 'reward', 'gift', 'free', 'otp'];

const BRANDS = {
  paytm: ['paytm.com'],
  phonepe: ['phonepe.com'],
  amazon: ['amazon.in', 'amazon.com'],
  flipkart: ['flipkart.com'],
  google: ['google.com', 'google.co.in'],
  paypal: ['paypal.com'],
  sbi: ['sbi.co.in', 'onlinesbi.sbi'],
  hdfc: ['hdfcbank.com'],
  icici: ['icicibank.com'],
  facebook: ['facebook.com'],
  instagram: ['instagram.com'],
  whatsapp: ['whatsapp.com'],
  netflix: ['netflix.com'],
  linkedin: ['linkedin.com'],
  naukri: ['naukri.com'],
  microsoft: ['microsoft.com'],
  apple: ['apple.com'],
  irctc: ['irctc.co.in'],
};

function badRequest(message) {
  const err = new Error(message);
  err.status = 400;
  return err;
}

export function analyzeUrl(rawInput) {
  let input = String(rawInput || '').trim();
  if (/\s/.test(input)) throw badRequest('Paste only the link, without spaces or extra text.');

  const hadScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(input);
  if (!hadScheme) input = `https://${input}`;

  let url;
  try {
    url = new URL(input);
  } catch {
    throw badRequest('That does not look like a valid link. Example: https://example.com/page');
  }

  if (!['http:', 'https:'].includes(url.protocol)) {
    throw badRequest('Only http and https links can be checked.');
  }

  const host = url.hostname.toLowerCase();
  const labels = host.split('.');
  const tld = labels[labels.length - 1];
  const hostTokens = host.split(/[.-]/);
  const flags = [];
  const add = (id, label, detail, weight) => flags.push({ id, label, detail, weight });

  if (hadScheme && url.protocol === 'http:') {
    add('no_https', 'Not encrypted (http, not https)', 'Real login and payment pages always use https. Anything you type here can be read by others.', 15);
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    add('ip_host', 'Uses a raw IP address', 'Genuine brands use a domain name, not numbers.', 30);
  }
  if (url.username || url.password) {
    add('credentials_in_url', 'Hides the real site with an @ trick', 'Everything before the @ is ignored by the browser. The real site is what comes after it.', 25);
  }
  if (host.includes('xn--')) {
    add('punycode', 'Look-alike characters in the domain', 'Special characters can imitate letters, making a fake site look identical to a real one.', 25);
  }
  if (labels.length > 4) {
    add('many_subdomains', 'Unusually many subdomains', 'Long chains like login.bank.secure.example.xyz are used to bury the real domain.', 15);
  }
  if (url.toString().length > 100) {
    add('long_url', 'Very long link', 'Long links often hide the real destination or carry tracking and redirect tricks.', 8);
  }
  if (RISKY_TLDS.includes(tld)) {
    add('risky_tld', `Risky domain ending (.${tld})`, 'Cheap or free endings like this are heavily used for throwaway scam sites.', 18);
  }
  if (SHORTENERS.some((s) => host === s || host.endsWith(`.${s}`))) {
    add('shortener', 'Shortened link', 'You cannot see where it leads until you open it.', 15);
  }

  for (const [brand, officials] of Object.entries(BRANDS)) {
    if (hostTokens.includes(brand)) {
      const official = officials.some((d) => host === d || host.endsWith(`.${d}`));
      if (!official) {
        add('brand_lookalike', `Pretends to be ${brand[0].toUpperCase()}${brand.slice(1)}`, `The name "${brand}" appears in this address, but the domain is not one of its official sites.`, 35);
        break;
      }
    }
  }

  const haystack = `${host}${url.pathname}${url.search}`.toLowerCase();
  const found = KEYWORDS.filter((k) => haystack.includes(k));
  if (found.length >= 2) {
    add('keywords', 'Several bait words in the address', `Words like ${found.slice(0, 3).join(', ')} are typical of phishing pages.`, 22);
  } else if (found.length === 1) {
    add('keywords', 'Bait word in the address', `The word "${found[0]}" is often used in phishing pages.`, 12);
  }

  if ((host.match(/-/g) || []).length >= 3) {
    add('many_hyphens', 'Many hyphens in the domain', 'Domains stuffed with hyphens usually imitate a longer, real brand name.', 10);
  }
  if (url.port && !['80', '443'].includes(url.port)) {
    add('odd_port', 'Unusual port number', 'Normal websites rarely use custom ports.', 10);
  }

  const score = Math.max(0, Math.min(100, flags.reduce((sum, f) => sum + f.weight, 0)));
  flags.sort((a, b) => b.weight - a.weight);
  return { score, flags };
}
