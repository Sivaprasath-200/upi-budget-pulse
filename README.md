# UPI Budget Pulse

**Theme:** Student Life & Learning  
**Target Audience:** Indian college students, hostelers, and everyday UPI users.

UPI Budget Pulse helps students track micro-UPI payments across GPay, PhonePe, Paytm, BHIM, Card, and Cash — turning scattered bank SMS alerts and small ₹20–₹200 transactions into clear monthly budget pulse insights.

---

## Features

- **Quick Paste SMS / Receipt Parser:** Paste Indian bank/UPI SMS alerts (or click built-in sample SMS chips) to automatically extract `₹` amount, merchant/recipient, payment app (GPay, PhonePe, Paytm, BHIM, Card), date, reference ID, and category.
- **Smart Transaction Entry:** Add expenses manually with live keyword-based category auto-detection (`swiggy`, `zomato`, `metro`, `bus`, `xerox`, `book`, `netflix`, `spotify`, `recharge`, etc.) and quick rupee presets (`₹25`, `₹50`, `₹120`, `₹250`, `₹500`).
- **Monthly Budget Pulse & Overspending Alerts:** Edit your monthly budget inline (or via presets), view remaining balance, percentage used, active-day average, and small-UPI leak totals (`< ₹150`), with automatic warning banners at 80%+ and 100%+ usage.
- **Category Breakdown & Visual Donut Chart:** Interactive breakdown across 7 categories (`Food & Mess`, `Travel/Transit`, `Academics/Books`, `Subscriptions`, `Shopping`, `Bills`, `Miscellaneous`). Click any category row to filter the transaction list.
- **Searchable, Filterable History + Undo Delete:** Filter by category, payment mode, search text, month, and sort order. Includes undo toast on delete.
- **One-Click Demo & Data Portability:** Load 16 realistic Indian student transactions in one click, clear all data with confirmation, and export to **CSV** or **JSON**.
- **100% Client-Side & Private:** Persists automatically in browser `localStorage` with zero login walls or external API keys required.

---

## Architecture & Project Structure

```text
├── index.html                  # HTML entry with responsive viewport & inline SVG ₹ favicon
├── package.json                # Vite, React 19, Tailwind CSS v4, Lucide icons
├── vite.config.js              # Vite config (relative base './' for Vercel/Netlify/GitHub Pages)
├── vercel.json                 # Ready-to-deploy Vercel configuration
├── netlify.toml                # Ready-to-deploy Netlify configuration
├── tests/
│   └── upiParser.test.js       # Node built-in test suite for UPI SMS & category parser
└── src/
    ├── App.jsx                 # Root state, month scoping, filters, toast & modals
    ├── main.jsx                # React mount entry
    ├── index.css               # Tailwind CSS v4 import & tabular numeral utilities
    ├── constants/
    │   └── categories.js       # 7 categories, badge/bar color tokens, payment modes
    ├── data/
    │   └── sampleTransactions.js # Current-month Indian student dataset & sample SMS presets
    ├── utils/
    │   ├── formatters.js       # en-IN currency (₹), short dates & month formatting
    │   ├── storage.js          # localStorage persistence & CSV/JSON export helpers
    │   └── upiParser.js        # Regex + weighted keyword parser for Indian UPI SMS/text
    └── components/
        ├── AddTransactionForm.jsx
        ├── BudgetOverview.jsx
        ├── CategoryBadge.jsx
        ├── CategoryBreakdown.jsx
        ├── ConfirmModal.jsx
        ├── SmsParserCard.jsx
        └── TransactionList.jsx
```

---

## Local Setup

### Prerequisites
- Node.js `>= 18` and `npm`

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Run unit tests for UPI SMS parser & classifier
npm test

# 3. Start local development server
npm run dev

# 4. Build production bundle
npm run build

# 5. Preview production build locally
npm run preview
```

---

## Deployment

`vite.config.js` sets `base: './'`, so the compiled `dist/` bundle works seamlessly on root domains and subpath hosting:

- **Vercel:** Push to GitHub and import the repository in Vercel (`vercel.json` is preconfigured).
- **Netlify:** Push to GitHub and import the repository in Netlify (`netlify.toml` is preconfigured).
- **GitHub Pages:** Build `dist/` and publish via GitHub Pages (`gh-pages` or GitHub Actions).
