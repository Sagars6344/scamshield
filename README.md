# 🛡️ ScamShield

**Spot the scam before it spots you.**

ScamShield is a full-stack web app that checks **job offers, SMS/emails and links** for scam patterns and explains the risk in plain language, with a score, the exact warning signs found, and what to do next.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)

> Final year project. Built to help job seekers and everyday users avoid the scams that reach their phone and inbox every day.

---

## 📸 Screenshots

> Add your screenshots in a `docs/` folder and update the paths below.

| Home | Scanner result |
|---|---|
| ![Home](docs/home.png) | ![Scanner](docs/scanner.png) |

| Dashboard | Learn centre |
|---|---|
| ![Dashboard](docs/dashboard.png) | ![Learn](docs/learn.png) |

---

## ✨ Features

- **Job offer checker**: flags registration fees, hiring over WhatsApp/Telegram, free-email recruiters, unrealistic pay, early Aadhaar/PAN requests, task-based "like and earn" jobs and more.
- **SMS / email checker**: catches fake KYC alerts, OTP traps, lottery bait, courier-fee scams, "digital arrest" threats, UPI/QR refund tricks, remote-access apps and investment doubling.
- **Link inspector**: analyses the link itself (it never opens it): look-alike brands, risky domain endings, raw IP addresses, `@` tricks, punycode, shorteners, missing https and bait keywords.
- **Risk score (0-100)** with a verdict: low, medium or high.
- **Plain-language explanation** of every warning sign and clear next steps.
- **AI-written summary** using the Claude API (optional, falls back to a built-in summary).
- **Dashboard** with total checks, risk split, average score and filterable history.
- **Learn centre** with guides on common Indian scams and the 1930 cyber helpline.
- **Modern UI**: animated hero, radar scan loader, animated risk gauge, dark/light theme, fully responsive.

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router, plain CSS (custom design system) |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose (optional, enables history) |
| Detection | Rule-based engines (job, message, link) with weighted scoring |
| AI explanation | Anthropic Claude API (optional) |
| ML hook | Optional Python scikit-learn service via `ML_SERVICE_URL` |

---

## 🧠 How detection works

1. The text or link is sent to the matching engine (`job`, `message` or `url`).
2. Each engine checks it against weighted rules. Every matched rule becomes a **warning sign** with a reason.
3. Weights are added up and capped at 100 to produce the **risk score**.
4. The score maps to a verdict: **0-29 low**, **30-59 medium**, **60-100 high**.
5. If `ML_SERVICE_URL` is set, job scans blend the rule score with an ML probability (50/50).
6. An explanation is generated with the Claude API if a key is set, otherwise a built-in summary is used.

> An automated check is a guide, not a guarantee. A low score does not prove something is safe.

---

## 📁 Project Structure

```
scamshield/
├── backend/
│   ├── src/
│   │   ├── controllers/     scanController.js
│   │   ├── middleware/      errorHandler.js
│   │   ├── models/          Scan.js
│   │   ├── routes/          scanRoutes.js
│   │   ├── services/        ruleEngine.js, messageEngine.js,
│   │   │                    urlEngine.js, mlClient.js, explainer.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      Navbar, Footer, ShieldHero, RiskGauge,
│   │   │                    ScanLoader, ScanResult, Reveal, ...
│   │   ├── pages/           Home, Scanner, Dashboard, Learn, NotFound
│   │   ├── api.js, data.js, hooks.js, utils.js
│   │   └── styles.css
│   ├── index.html
│   └── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- MongoDB (local or MongoDB Atlas). Optional: only needed for history and the dashboard.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/scamshield.git
cd scamshield
```

### 2. Start the backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The API runs on `http://localhost:5000`.

### 3. Start the frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies `/api` requests to the backend.

---

## 🔐 Environment Variables

Create `backend/.env` from `backend/.env.example`:

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | API port. Default `5000`. |
| `CLIENT_ORIGIN` | No | Allowed frontend origin. Default `http://localhost:5173`. |
| `MONGO_URI` | No | MongoDB connection string. Enables saved history and the dashboard. |
| `ANTHROPIC_API_KEY` | No | Enables AI-written explanations. A built-in summary is used if empty. |
| `ANTHROPIC_MODEL` | No | Claude model name for explanations. |
| `ML_SERVICE_URL` | No | URL of a Python ML service exposing `POST /predict`. |

> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

---

## 📡 API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Body | Description |
|---|---|---|---|
| `GET` | `/health` | none | Health check |
| `POST` | `/scan/job` | `{ "text": "..." }` | Check a job offer |
| `POST` | `/scan/message` | `{ "text": "..." }` | Check an SMS or email |
| `POST` | `/scan/url` | `{ "text": "https://..." }` | Check a link |
| `GET` | `/scan/history` | none | Recent checks (needs MongoDB) |
| `GET` | `/scan/meta` | none | Signal count and total checks |

**Example request**

```bash
curl -X POST http://localhost:5000/api/scan/url \
  -H "Content-Type: application/json" \
  -d '{"text":"http://sbi-kyc-verify.xyz/login"}'
```

**Example response**

```json
{
  "id": null,
  "type": "url",
  "score": 90,
  "verdict": "high",
  "flags": [
    {
      "id": "brand_lookalike",
      "label": "Pretends to be Sbi",
      "detail": "The name \"sbi\" appears in this address, but the domain is not one of its official sites.",
      "weight": 35
    }
  ],
  "mlProbability": null,
  "explanation": "This looks like a scam. Do not pay money, share documents or codes, or click anything."
}
```

---

## 🧪 Try it with sample inputs

**Job scam (expected: high risk)**

```
Congratulations! You have been selected for a work from home job. Earn Rs 5000 per day, no interview needed. Pay a refundable registration fee of Rs 1500 and send your Aadhaar on WhatsApp. Limited seats, apply now. hr.jobs@gmail.com
```

**Phishing message (expected: high risk)**

```
Dear customer, your SBI account will be blocked today. Update KYC now at http://sbi-kyc-update.xyz/login and share the OTP you receive.
```

**Safe link (expected: low risk)**

```
https://www.google.com/search?q=cats
```

---

## 🗺️ Roadmap

- [ ] Python ML service (scikit-learn) trained on the Fake Job Postings dataset
- [ ] User authentication and personal history
- [ ] Community scam reports and an admin review panel
- [ ] Browser extension for one-click checks
- [ ] Multi-language support (Hindi and more)
- [ ] Deployment: frontend on Vercel, backend on Render

---

## 🆘 Been scammed?

If you already paid money or shared an OTP or bank details:

1. Call your bank immediately to block the card or account.
2. Call the national cyber crime helpline **1930**.
3. Report at **[cybercrime.gov.in](https://cybercrime.gov.in)**.

---

## ⚠️ Disclaimer

ScamShield is an educational project. Its results are based on pattern matching and should be treated as guidance only. Never share passwords, OTPs or card numbers with any checker, and always verify employers and senders through official channels.

---

## 👨‍💻 Author

**Sagar**
Web Development Student | React.js, Node.js, Django

- GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
- LinkedIn: [your-profile](https://linkedin.com/in/your-profile)

---

⭐ If this project helped you, consider giving it a star.
