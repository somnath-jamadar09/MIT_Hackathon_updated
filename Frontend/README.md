# LoanGuard AI — Frontend (React + Vite)

**Version 5.0** | Built from SRS v5.0 + SDD v5.0 | April 2026

A production-grade React frontend for the LoanGuard AI Loan Default Risk Prediction System.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server (opens on http://localhost:3000)
npm run dev

# Build for production
npm run build
```

---

## 📁 Project Structure

```
loanguard-ai/
├── index.html                            ← HTML entry point
├── vite.config.js                        ← Vite configuration
├── package.json
├── README.md
└── src/
    ├── main.jsx                          ← React root mount
    ├── App.jsx                           ← Root app + page router
    │
    ├── assets/
    │   └── styles/
    │       └── globals.css               ← Design tokens, CSS variables, animations
    │
    ├── context/
    │   └── AppContext.jsx                ← Global state (officer session, notifications)
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.jsx                ← Master layout wrapper
    │   │   ├── Sidebar.jsx               ← Navigation sidebar with role indicator
    │   │   └── Topbar.jsx                ← Header bar with notifications
    │   │
    │   └── shared/
    │       ├── StatCard.jsx              ← Reusable KPI metric card
    │       ├── RiskGauge.jsx             ← SVG arc gauge (PD + confidence)
    │       └── CounterfactualPanel.jsx   ← "What would flip this?" panel (FR-CF)
    │
    └── pages/
        ├── Dashboard.jsx                 ← KPIs, live decision feed, risk distribution
        ├── LoanApplication.jsx           ← 3-step form → AI scoring results
        ├── OfficerReview.jsx             ← Human-in-the-Loop review queue (FR-HITL)
        ├── ModelMonitoring.jsx           ← AUROC, drift, fairness, fallback tabs
        └── ABTesting.jsx                 ← A/B experiment center (FR-ABTEST)
```

---

## 🗺️ Pages & SRS/SDD Coverage

| Page | Route Key | SRS/SDD Sections |
|---|---|---|
| **Dashboard** | `dashboard` | FR-BIZ, FR-MON (KPIs summary) |
| **Loan Application** | `application` | FR-DE, FR-CONF §11, FR-PROFIT §12, FR-CF §18 |
| **Officer Review** | `officer` | FR-HITL §17 (full spec: editable fields, overrides, doc checklist, SLA) |
| **ML Monitoring** | `monitoring` | FR-MON, FR-FAIR §13, FR-FAIL §14, FR-CONF §8 |
| **A/B Testing** | `abtesting` | FR-ABTEST §16 (traffic split, metrics, significance gate) |

---

## 🎨 Design System

- **Fonts**: Syne (display/headings) + DM Mono (body/data)
- **Theme**: Deep navy-black (`#080c14`) + warm amber (`#f5a623`) accent
- **Accents**: Amber (primary), Cyan (info), Green (approve), Red (reject/alert), Purple (special)
- **All colors**: Available as CSS variables in `globals.css`

---

## ✅ SRS Requirements Implemented in UI

- **FR-CONF-03**: Confidence gating shown on scoring results (HIGH/MEDIUM/LOW)
- **FR-PROFIT-02**: Profit tier + minimum viable rate displayed on application results
- **FR-HITL-02**: Override reason vocabulary enforced (dropdown with 5 controlled values)
- **FR-HITL-03**: Loan amount capped at requested amount; rate band validated
- **FR-HITL-02**: Officer notes minimum 20 characters enforced
- **FR-CF-04**: Counterfactuals shown on both Application and Officer Review pages
- **FR-FAIR-01**: Fairness audit table with gap detection and proxy feature flags
- **FR-FAIL**: Fallback scorer rules and usage stats on Monitoring page
- **FR-ABTEST-04**: Statistical significance gate checklist with promotion button

---

## 🔧 Tech Stack

- **React 18** with hooks
- **Vite 5** build tool
- **CSS Custom Properties** for theming
- **Google Fonts** (Syne, DM Mono, Instrument Serif)
- No additional UI libraries — pure React + CSS
