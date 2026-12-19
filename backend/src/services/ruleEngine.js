// Each rule: a regex, a weight (how strongly it signals a scam) and a plain-language reason.
const RULES = [
  {
    id: 'upfront_fee',
    label: 'Asks you to pay money',
    detail: 'Real employers never charge for registration, training, kits, security deposits or background checks.',
    weight: 35,
    pattern: /(registration|training|security|refundable|processing|joining|application|kit|verification)\s+(fee|deposit|charges?|amount)|pay\s+(a\s+)?(small\s+)?(fee|deposit|amount)|send\s+(money|rs\.?|₹|inr)/i,
  },
  {
    id: 'messaging_app',
    label: 'Hiring through WhatsApp or Telegram',
    detail: 'Recruiters from real companies use official email and portals, not personal chat apps.',
    weight: 20,
    pattern: /whats\s?app|telegram|signal\s+app|contact\s+(us\s+)?on\s+(wa|whatsapp)/i,
  },
  {
    id: 'free_email',
    label: 'Free email address instead of a company domain',
    detail: 'Gmail, Yahoo or Outlook addresses are common in fake offers.',
    weight: 15,
    pattern: /[a-z0-9._%+-]+@(gmail|yahoo|outlook|hotmail|rediffmail|proton(mail)?)\.(com|in|me)/i,
  },
  {
    id: 'unrealistic_pay',
    label: 'Unrealistic pay for little work',
    detail: 'Very high earnings with no skills or experience is a classic bait.',
    weight: 20,
    pattern: /(earn|income|salary|paid)\s+(up\s+to\s+)?(rs\.?|₹|inr|\$)?\s?\d{1,3}[,\s]?\d{3,}\s*(\/|per)?\s*(day|daily|week|weekly)|(₹|rs\.?)\s?\d{1,2}[,\s]?\d{3}\s*(\/|per)\s*(hour|hr|day)|earn\s+lakhs?|lakhs?\s+per\s+month\s+from\s+home/i,
  },
  {
    id: 'no_experience',
    label: 'No skills or interview needed',
    detail: 'Offers that skip qualifications and interviews are usually a trap.',
    weight: 15,
    pattern: /no\s+(experience|interview|qualification|skills?)\s+(needed|required)|without\s+(any\s+)?(interview|experience)|direct\s+(joining|selection|offer)|100%\s+(job\s+)?(guarantee|placement)/i,
  },
  {
    id: 'urgency',
    label: 'Pressure to act fast',
    detail: 'Scammers create urgency so you do not stop to verify.',
    weight: 12,
    pattern: /(limited|few)\s+(seats|slots|vacancies|positions)|apply\s+(immediately|now|today)|hurry|last\s+chance|offer\s+(expires|valid)|within\s+\d+\s+(hours?|hrs?)/i,
  },
  {
    id: 'sensitive_docs',
    label: 'Asks for sensitive documents early',
    detail: 'Aadhaar, PAN, bank details or OTP should not be shared before a verified offer.',
    weight: 25,
    pattern: /(aadhaar|aadhar|pan\s+card|bank\s+(account|details|statement)|passport\s+copy|otp|cvv|atm\s+pin|debit\s+card)/i,
  },
  {
    id: 'work_from_home_simple',
    label: 'Simple task jobs (like, review, data entry at scale)',
    detail: 'Task-based earning (liking videos, product reviews, typing) is a very common fraud pattern.',
    weight: 18,
    pattern: /(like|subscribe|rate|review)\s+(videos?|products?|youtube|google\s+maps|apps?)|copy\s*paste\s+(job|work)|data\s+entry\s+(job|work)\s+from\s+home|part\s*time\s+online\s+(job|work)/i,
  },
  {
    id: 'crypto_payment',
    label: 'Crypto or gift card involved',
    detail: 'Legitimate employers do not pay or collect through crypto, gift cards or UPI to personal numbers.',
    weight: 25,
    pattern: /crypto|bitcoin|usdt|gift\s*card|upi\s+(id|to)|google\s*pay|phonepe|paytm\s+to/i,
  },
  {
    id: 'shortened_link',
    label: 'Shortened or suspicious link',
    detail: 'Short links hide the real destination.',
    weight: 12,
    pattern: /https?:\/\/(bit\.ly|tinyurl\.com|t\.co|cutt\.ly|rb\.gy|is\.gd|shorturl\.at|wa\.me)\//i,
  },
  {
    id: 'offer_without_apply',
    label: 'Offer you never applied for',
    detail: 'Be careful when someone offers a job before you ever applied or interviewed.',
    weight: 15,
    pattern: /(you\s+(have\s+been|are)\s+(selected|shortlisted|chosen))|congratulations[,!\s]+you|your\s+(resume|profile)\s+(has\s+been\s+)?(selected|shortlisted)/i,
  },
];

// Signals that lower suspicion a little (not proof of safety).
const TRUST_SIGNALS = [
  {
    id: 'official_process',
    pattern: /(interview\s+(round|process)|technical\s+round|hr\s+round|apply\s+(on|through)\s+(our\s+)?(careers?|official)\s+(page|site|portal))/i,
    reduction: 10,
  },
];

export function analyzeWithRules(rawText) {
  const text = String(rawText || '');
  const flags = [];
  let score = 0;

  for (const rule of RULES) {
    if (rule.pattern.test(text)) {
      flags.push({ id: rule.id, label: rule.label, detail: rule.detail, weight: rule.weight });
      score += rule.weight;
    }
  }

  for (const signal of TRUST_SIGNALS) {
    if (signal.pattern.test(text)) score -= signal.reduction;
  }

  score = Math.max(0, Math.min(100, score));
  flags.sort((a, b) => b.weight - a.weight);

  return { score, flags };
}

export function verdictFromScore(score) {
  if (score >= 60) return 'high';
  if (score >= 30) return 'medium';
  return 'low';
}
