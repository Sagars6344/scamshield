export const SAMPLES = {
  job: 'Congratulations! You have been selected for a work from home job. Earn ₹5000 per day, no interview needed. Pay a refundable registration fee of ₹1500 and send your Aadhaar on WhatsApp. Limited seats, apply now. hr.jobs@gmail.com',
  message:
    'Dear customer, your SBI account will be blocked today. Update KYC now at http://sbi-kyc-update.xyz/login and share the OTP you receive. Do not tell anyone.',
  url: 'http://sbi-kyc-verify.xyz/login?update=account',
};

export const MARQUEE = [
  'Fake job offers',
  'KYC phishing',
  'Lottery prizes',
  'Parcel fee scams',
  'Digital arrest',
  'UPI refund traps',
  'Task and like scams',
  'Investment doubling',
  'Fake bank links',
  'Remote-access apps',
];

export const FEATURES = [
  { icon: 'briefcase', color: 'violet', title: 'Job offer checker', text: 'Spots registration fees, WhatsApp hiring, free-email recruiters, unrealistic pay and early document requests.' },
  { icon: 'message', color: 'cyan', title: 'SMS and email checker', text: 'Catches fake KYC alerts, OTP traps, lottery bait, courier fees and threats of arrest.' },
  { icon: 'link', color: 'pink', title: 'Link inspector', text: 'Reads the link itself: look-alike brands, risky endings, hidden redirects and missing https.' },
  { icon: 'bolt', color: 'amber', title: 'Instant red-flag list', text: 'Every warning sign is listed with a plain reason, so you learn what to look for next time.' },
  { icon: 'chart', color: 'green', title: 'Your dashboard', text: 'See how many checks you ran, how many were risky, and your recent results in one place.' },
  { icon: 'book', color: 'blue', title: 'Learn centre', text: 'Short guides on the scams that are going around in India and exactly what to do about them.' },
];

export const STEPS = [
  { icon: 'copy', title: 'Paste it', text: 'Drop in the job message, SMS, email or link that feels off.' },
  { icon: 'search', title: 'We analyse it', text: 'Dozens of scam patterns are checked and combined into one risk score.' },
  { icon: 'shield', title: 'You decide safely', text: 'Get a verdict, the reasons behind it and clear next steps.' },
];

export const SCAMS = [
  {
    icon: 'briefcase', color: 'violet', title: 'Fake job offer',
    text: 'A recruiter offers you a job without an interview, then asks for a "registration", "training" or "security" fee.',
    signs: ['Offer arrives before any interview', 'Hiring through WhatsApp or Telegram', 'Recruiter uses a Gmail or Yahoo address'],
    action: 'Never pay to get a job. Verify the company on its official careers page.',
  },
  {
    icon: 'bolt', color: 'amber', title: 'Task and like scam',
    text: 'You are paid small amounts to like videos or review products, then pushed to "invest" to unlock bigger earnings.',
    signs: ['Easy money for simple tasks', 'Small payout first to build trust', 'Later asks you to deposit money'],
    action: 'Stop at the first deposit request. Genuine tasks never need your money.',
  },
  {
    icon: 'bank', color: 'cyan', title: 'KYC and bank phishing',
    text: 'A message says your account will be blocked unless you update KYC through a link or by sharing an OTP.',
    signs: ['Account blocked threat', 'Link to a look-alike bank site', 'Asks for OTP, PIN or card details'],
    action: 'Open your bank app yourself. Banks never ask for OTP or PIN.',
  },
  {
    icon: 'gift', color: 'pink', title: 'Lottery and prize',
    text: 'You "won" a prize or lucky draw you never entered and must pay tax or a fee to claim it.',
    signs: ['Contest you never joined', 'Fee needed to release the prize', 'Pressure to reply quickly'],
    action: 'Ignore and delete. You cannot win a draw you did not enter.',
  },
  {
    icon: 'box', color: 'green', title: 'Parcel and customs fee',
    text: 'A fake courier says your parcel is stuck and asks for a small fee through a link.',
    signs: ['Parcel you are not expecting', 'Small fee via a link', 'Look-alike courier website'],
    action: 'Track parcels only inside the official courier or shopping app.',
  },
  {
    icon: 'alert', color: 'red', title: 'Digital arrest',
    text: 'Callers pose as police, CBI or customs, claim a case against you and demand money to "settle" it on video call.',
    signs: ['Threat of arrest over a call', 'Told to stay on video and keep it secret', 'Asked to transfer money to verify'],
    action: 'Hang up. No agency arrests or takes money over a video call. Call 1930.',
  },
  {
    icon: 'phone', color: 'blue', title: 'UPI refund and QR trap',
    text: 'A buyer or "support agent" asks you to scan a QR code or approve a request to receive a refund.',
    signs: ['Asks you to scan a QR to receive money', 'Sends a collect request', 'Wants you to enter your UPI PIN'],
    action: 'Receiving money never needs your PIN or a scan. Decline the request.',
  },
  {
    icon: 'trend', color: 'violet', title: 'Investment doubling',
    text: 'Telegram or WhatsApp groups promise guaranteed profit or double returns with "insider tips".',
    signs: ['Guaranteed or fixed returns', 'Screenshots of big profits', 'Push to invest fast in a private app'],
    action: 'Invest only through SEBI-registered platforms. No one can guarantee profit.',
  },
];

export const RULES = [
  'Real jobs never charge you money.',
  'OTP, PIN and CVV are for you alone.',
  'Urgency is a tactic. Slow down.',
  'Open apps yourself instead of tapping links.',
  'If it sounds too good, verify it twice.',
];

export const FAQ = [
  { q: 'Does a low score mean the message is safe?', a: 'No. A low score only means we did not find known scam patterns. Scammers change their wording, so always confirm the sender through an official website or app.' },
  { q: 'Does ScamShield open the link I paste?', a: 'No. The link checker reads the address itself: its domain, ending, structure and look-alike tricks. It never visits the site.' },
  { q: 'Are my checks saved?', a: 'Your checks appear in the dashboard only when the server is connected to a database. Do not paste passwords, OTPs or card numbers into any checker.' },
  { q: 'What if I already paid or shared an OTP?', a: 'Act fast. Call your bank to block the card or account, then call the national cyber helpline 1930 and file a report at cybercrime.gov.in.' },
];
