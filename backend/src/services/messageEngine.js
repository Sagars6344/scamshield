// Rules for SMS / email / chat messages (phishing, fake offers, impersonation).
const RULES = [
  {
    id: 'otp_request',
    label: 'Asks for OTP, PIN or password',
    detail: 'No bank, company or government office will ever ask you to share an OTP, PIN or password.',
    weight: 35,
    pattern: /(share|send|tell|give|enter|provide).{0,25}(otp|pin|cvv|password)|otp\s+(is\s+)?required/i,
  },
  {
    id: 'remote_app',
    label: 'Asks you to install a remote-access app',
    detail: 'AnyDesk, TeamViewer and similar apps let a stranger control your phone and bank apps.',
    weight: 35,
    pattern: /anydesk|teamviewer|quick\s?support|rustdesk|screen\s+share\s+app/i,
  },
  {
    id: 'fake_authority',
    label: 'Threatens legal action or arrest',
    detail: 'Police, CBI, RBI, customs and tax offices do not threaten arrest or ask for money over phone or chat.',
    weight: 30,
    pattern: /digital\s+arrest|(rbi|income\s+tax|police|cbi|customs|trai|narcotics|cyber\s+cell).{0,40}(notice|case|arrest|warrant|legal\s+action|fir)/i,
  },
  {
    id: 'kyc_blocked',
    label: 'Says your account will be blocked',
    detail: 'Fake KYC and account-suspension messages are the most common banking phishing trick.',
    weight: 30,
    pattern: /kyc.{0,30}(update|expire|pending|verify)|account.{0,25}(blocked|suspended|frozen|freezed|closed|deactivated)|(blocked|suspended).{0,20}account/i,
  },
  {
    id: 'lottery_prize',
    label: 'Claims you won a prize or lottery',
    detail: 'You cannot win a contest you never entered. These messages always lead to a fee or data theft.',
    weight: 30,
    pattern: /lottery|lucky\s+draw|you\s+(have\s+)?won|jackpot|prize\s+(money|amount)|winner|claim\s+your\s+(prize|reward|gift)/i,
  },
  {
    id: 'qr_refund',
    label: 'Refund or cashback needing a QR scan or UPI request',
    detail: 'Receiving money never needs a QR scan, PIN or approval from you. That only sends money out.',
    weight: 30,
    pattern: /(refund|cashback|reward).{0,50}(upi|qr|collect\s+request|approve)|scan\s+(this\s+)?qr/i,
  },
  {
    id: 'investment_bait',
    label: 'Guaranteed returns or money doubling',
    detail: 'No genuine investment can guarantee profit. Promises like this are bait for fraud.',
    weight: 28,
    pattern: /(guaranteed|assured|fixed)\s+(returns?|profit|income)|double\s+your\s+money|\d+\s?%\s+(returns?|profit)\s+(daily|weekly|per\s+day)|insider\s+tips?|vip\s+(group|stock)/i,
  },
  {
    id: 'bill_threat',
    label: 'Utility disconnection threat',
    detail: 'Fake "electricity will be cut tonight" messages push you to call a scammer.',
    weight: 28,
    pattern: /(electricity|power|gas|water)\s+(bill|connection|supply).{0,50}(disconnect|cut|terminate|tonight|today)/i,
  },
  {
    id: 'parcel_fee',
    label: 'Parcel stuck and a fee is needed',
    detail: 'Fake courier and customs messages ask for a small fee to steal your card or UPI details.',
    weight: 25,
    pattern: /(parcel|courier|package|shipment|customs).{0,50}(held|stuck|pending|fee|charges?|delivery\s+failed|address\s+incomplete)/i,
  },
  {
    id: 'click_link',
    label: 'Pushes you to click a link',
    detail: 'Phishing messages need you to open a link. Go to the official app or site yourself instead.',
    weight: 18,
    pattern: /(click|tap|open|visit)\s+(on\s+)?(the\s+)?(link|here|below|url)|https?:\/\/\S+/i,
  },
  {
    id: 'shortened_link',
    label: 'Shortened link hides the destination',
    detail: 'Short links make it impossible to see where you are really going.',
    weight: 14,
    pattern: /https?:\/\/(bit\.ly|tinyurl\.com|t\.co|cutt\.ly|rb\.gy|is\.gd|shorturl\.at|wa\.me|goo\.gl|ow\.ly)\//i,
  },
  {
    id: 'urgency',
    label: 'Pressure to act right now',
    detail: 'Scammers rush you so you do not stop to think or ask someone.',
    weight: 14,
    pattern: /(immediately|urgent(ly)?|within\s+\d+\s+(hours?|hrs?|minutes?|mins?)|today\s+only|last\s+(chance|warning)|final\s+notice|act\s+now|expires?\s+(today|tonight))/i,
  },
  {
    id: 'secrecy',
    label: 'Asks you to keep it secret',
    detail: 'Telling you not to inform family or the bank is a strong sign of manipulation.',
    weight: 25,
    pattern: /(do\s+not|don't|dont)\s+(tell|inform|share\s+with|disconnect).{0,30}(anyone|family|bank|call)|keep\s+(this\s+)?(confidential|secret)/i,
  },
];

export function analyzeMessage(rawText) {
  const text = String(rawText || '');
  const flags = [];
  let score = 0;

  for (const rule of RULES) {
    if (rule.pattern.test(text)) {
      flags.push({ id: rule.id, label: rule.label, detail: rule.detail, weight: rule.weight });
      score += rule.weight;
    }
  }

  score = Math.max(0, Math.min(100, score));
  flags.sort((a, b) => b.weight - a.weight);
  return { score, flags };
}
