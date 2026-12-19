export const TYPE_META = {
  job: { label: 'Job offer', icon: 'briefcase' },
  message: { label: 'SMS / Email', icon: 'message' },
  url: { label: 'Link', icon: 'link' },
};

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function guessType(text) {
  const t = text.trim();
  if (!/\s/.test(t) && /^(https?:\/\/)?[^\s/]+\.[a-z]{2,}(\/\S*)?$/i.test(t)) return 'url';
  if (/(job|hiring|vacanc|salary|work from home|interview|recruit|resume|offer letter|per day|per month)/i.test(t)) {
    return 'job';
  }
  return 'message';
}

export const VERDICT_TITLE = {
  high: 'High risk. This is very likely a scam.',
  medium: 'Medium risk. Verify before you act.',
  low: 'Low risk. Still verify before you trust it.',
};

export const NEXT_STEPS = {
  high: [
    'Do not pay, reply or click anything in it.',
    'Never share Aadhaar, PAN, bank details, OTP or PIN.',
    'Block the sender and report the message.',
    'If you already paid or shared codes, call 1930 right away or report at cybercrime.gov.in.',
  ],
  medium: [
    'Search the company or sender name with the word "scam".',
    'Contact them using a number or email from their official website, not from this message.',
    'Do not pay or share documents until you have verified them.',
  ],
  low: [
    'Confirm the sender on their official website or app.',
    'Remember: a real job, refund or prize never needs you to pay first.',
    'Scan again if the sender changes the story or asks for money.',
  ],
};
