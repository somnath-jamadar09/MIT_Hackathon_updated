# LoanGuard AI
 
Loan Default Risk Prediction platform. React frontend, dual-portal system: bank side (loanguard) and borrower side.
 
## Stack
 
- React 18.3.1
- Vite 6.4.2
- Context API for state (AppContext)
## Portals
 
**Bank/Server side**
- Dashboard — overview, metrics
- LoanApplication — process applications
- OfficerReview — officer review flow
**User/Borrower side**
- UserDashboard
- UserApplyLoan
- UserLoanStatus
- UserRepayment
- UserEMISuggester — EMI calculator/suggestion tool
## Extra module
 
ABTesting page — A/B test tracking
ModelMonitoring page — track model performance (risk-prediction model behind app)
 
## Structure
 
```
Frontend/
├── src/
│   ├── App.jsx           # routing, auth state, portal switch
│   ├── main.jsx
│   ├── context/
│   │   └── AppContext.jsx
│   ├── components/
│   │   ├── layout/        # Layout, UserLayout
│   │   └── shared/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── LoanApplication.jsx
│   │   ├── OfficerReview.jsx
│   │   ├── ABTesting.jsx
│   │   ├── ModelMonitoring.jsx
│   │   └── user/
│   └── assets/styles/
└── package.json
```
 
## Run
 
```bash
cd Frontend
npm install
npm run dev
```
 
Build: `npm run build`
Preview: `npm run preview`
 
## Auth flow
 
Login screen gates app. On login, `portal` field ("bank" or user) picks which layout/pages render. Officer data built from bank user for AppContext.
 
## Note
 
No backend code in this repo — frontend only. Add API/model-serving details here once backend wired in.
