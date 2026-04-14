import { useState } from "react";
import RiskGauge from "../components/shared/RiskGauge";
import CounterfactualPanel from "../components/shared/CounterfactualPanel";

const initialForm = {
  applicant_name: "", pan: "", income_monthly: "", employment_type: "salaried",
  loan_amount: "", loan_purpose: "personal", tenure_months: "36",
  existing_emi: "", cibil_score: "", upi_txn_monthly: "",
};

const mockResult = {
  application_id: "APP-2842",
  pd: 0.23,
  risk_tier: "AMBER",
  decision: "HUMAN_REVIEW",
  confidence_score: 0.74,
  confidence_tier: "MEDIUM",
  foir: 0.42,
  foir_tier: "GREEN",
  expected_profit: 14800,
  profit_tier: "POSITIVE",
  minimum_viable_rate: null,
  recommended_amount: 150000,
  rate_offered: 13.5,
  top_risk_reasons: [
    "FOIR borderline: 42% (cap: 50%)",
    "Credit history < 24 months",
    "Existing EMI burden elevated",
    "Employment tenure < 2 years",
    "UPI activity below median",
  ],
  counterfactuals: [
    {
      feature: "existing_emi_monthly",
      current_value: 12000,
      required_value: 9500,
      delta: -2500,
      delta_unit: "INR/month",
      message: "Reduce existing EMI by ₹2,500/month → FOIR drops from 42% to 36% (GREEN tier, high approval likelihood)",
      feasibility: "HIGH",
    },
    {
      feature: "loan_amount",
      current_value: 200000,
      required_value: 150000,
      delta: -50000,
      delta_unit: "INR",
      message: "Apply for ₹1,50,000 instead of ₹2,00,000 → within your repayment capacity at current income",
      feasibility: "HIGH",
    },
    {
      feature: "loan_tenure_months",
      current_value: 36,
      required_value: 48,
      delta: 12,
      delta_unit: "months",
      message: "Extend tenure to 48 months → monthly EMI reduces to ₹3,850 (FOIR improves to 38%)",
      feasibility: "MEDIUM",
    },
  ],
};

function ResultDecisionBanner({ decision }) {
  const configs = {
    AUTO_APPROVE: { bg: "rgba(34,200,126,0.10)", border: "rgba(34,200,126,0.3)", color: "var(--accent-green)",  icon: "✓", label: "AUTO APPROVED",  sub: "Loan approved automatically by AI engine" },
    AUTO_REJECT:  { bg: "rgba(232,68,94,0.10)",  border: "rgba(232,68,94,0.3)",  color: "var(--accent-red)",   icon: "✕", label: "AUTO REJECTED",  sub: "Does not meet credit policy thresholds" },
    HUMAN_REVIEW: { bg: "rgba(245,166,35,0.10)", border: "rgba(245,166,35,0.3)", color: "var(--accent-amber)", icon: "◎", label: "HUMAN REVIEW",    sub: "Referred to credit officer for manual assessment" },
  };
  const c = configs[decision] || configs.HUMAN_REVIEW;
  return (
    <div style={{ padding: "20px 24px", borderRadius: "var(--radius-lg)", background: c.bg, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: c.color + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: c.color, fontWeight: 700 }}>{c.icon}</div>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, color: c.color }}>{c.label}</div>
        <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>{c.sub}</div>
      </div>
    </div>
  );
}

export default function LoanApplication() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleScore = () => {
    setLoading(true);
    setTimeout(() => { setResult(mockResult); setLoading(false); }, 1600);
  };

  const handleReset = () => { setResult(null); setForm(initialForm); setStep(1); };

  return (
    <div style={{ display: "grid", gridTemplateColumns: result ? "1fr 420px" : "1fr", gap: 24, transition: "all 0.3s" }}>
      {/* Application Form */}
      <div className="card fade-up">
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17 }}>Loan Application Form</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>Enter applicant details to run AI risk scoring</div>
        </div>

        {/* Step indicator */}
        <div style={{ display: "flex", gap: 0, marginBottom: 24 }}>
          {["Applicant Info", "Loan Details", "Financial Profile"].map((s, i) => (
            <button key={i} onClick={() => setStep(i + 1)} style={{
              flex: 1, padding: "10px", border: "none", cursor: "pointer", fontFamily: "var(--font-body)",
              fontSize: 11, fontWeight: step === i + 1 ? 600 : 400,
              background: step === i + 1 ? "var(--bg-elevated)" : "var(--bg-deep)",
              color: step === i + 1 ? "var(--accent-amber)" : "var(--text-muted)",
              borderBottom: step === i + 1 ? "2px solid var(--accent-amber)" : "2px solid var(--border-subtle)",
              transition: "all 0.18s",
              letterSpacing: "0.05em",
            }}>{i + 1}. {s}</button>
          ))}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="e.g. Rohit Mehta" value={form.applicant_name} onChange={(e) => update("applicant_name", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">PAN Number</label>
                <input className="form-input" placeholder="ABCDE1234F" value={form.pan} onChange={(e) => update("pan", e.target.value.toUpperCase())} maxLength={10} />
              </div>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Monthly Income (₹)</label>
                <input className="form-input" type="number" placeholder="50000" value={form.income_monthly} onChange={(e) => update("income_monthly", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Employment Type</label>
                <select className="form-input" value={form.employment_type} onChange={(e) => update("employment_type", e.target.value)}>
                  <option value="salaried">Salaried</option>
                  <option value="self_employed">Self Employed</option>
                  <option value="business">Business Owner</option>
                  <option value="gig">Gig Worker</option>
                </select>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
              <button className="btn btn-primary" onClick={() => setStep(2)}>Next →</button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Loan Amount (₹)</label>
                <input className="form-input" type="number" placeholder="200000" value={form.loan_amount} onChange={(e) => update("loan_amount", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Loan Purpose</label>
                <select className="form-input" value={form.loan_purpose} onChange={(e) => update("loan_purpose", e.target.value)}>
                  <option value="personal">Personal</option>
                  <option value="home">Home Improvement</option>
                  <option value="education">Education</option>
                  <option value="medical">Medical</option>
                  <option value="vehicle">Vehicle</option>
                  <option value="business">Business</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Tenure (months): {form.tenure_months}</label>
              <input type="range" min="3" max="120" step="3" value={form.tenure_months}
                onChange={(e) => update("tenure_months", e.target.value)}
                style={{ width: "100%", accentColor: "var(--accent-amber)" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text-muted)" }}>
                <span>3 months</span><span style={{ color: "var(--accent-amber)" }}>{form.tenure_months} months selected</span><span>120 months</span>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary" onClick={() => setStep(3)}>Next →</button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Existing Monthly EMI (₹)</label>
                <input className="form-input" type="number" placeholder="12000" value={form.existing_emi} onChange={(e) => update("existing_emi", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">CIBIL Score</label>
                <input className="form-input" type="number" placeholder="720" min="300" max="900" value={form.cibil_score} onChange={(e) => update("cibil_score", e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">UPI Transactions / Month</label>
              <input className="form-input" type="number" placeholder="35" value={form.upi_txn_monthly} onChange={(e) => update("upi_txn_monthly", e.target.value)} />
            </div>

            {/* FOIR preview */}
            {form.income_monthly && form.existing_emi && form.loan_amount && (
              <div style={{ padding: 14, background: "var(--bg-elevated)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8 }}>FOIR Preview (Fixed Obligation to Income Ratio)</div>
                {(() => {
                  const emi = Number(form.existing_emi);
                  const income = Number(form.income_monthly);
                  const newEmi = (Number(form.loan_amount) * 0.01); // rough
                  const foir = ((emi + newEmi) / income);
                  const foirPct = Math.round(foir * 100);
                  const foirColor = foirPct < 40 ? "var(--accent-green)" : foirPct < 50 ? "var(--accent-amber)" : "var(--accent-red)";
                  return (
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 12 }}>Estimated FOIR</span>
                        <span style={{ fontSize: 14, fontWeight: 700, color: foirColor, fontFamily: "var(--font-display)" }}>{foirPct}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${Math.min(foirPct, 100)}%`, background: foirColor }} />
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <button className="btn btn-secondary" onClick={() => setStep(2)}>← Back</button>
              <button className="btn btn-primary" onClick={handleScore} disabled={loading}
                style={{ minWidth: 160, justifyContent: "center" }}>
                {loading ? (
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 14, height: 14, border: "2px solid #08010c", borderTop: "2px solid transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" }}></span>
                    Scoring...
                  </span>
                ) : "⊛ Run AI Scoring"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Panel */}
      {result && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Decision banner */}
          <div className="fade-up">
            <ResultDecisionBanner decision={result.decision} />
          </div>

          {/* Score card */}
          <div className="card fade-up fade-up-1">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Risk Score</div>
            <RiskGauge pd={result.pd} confidenceScore={result.confidence_score} confidenceTier={result.confidence_tier} riskTier={result.risk_tier} />
          </div>

          {/* Financial summary */}
          <div className="card fade-up fade-up-2">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Financial Summary</div>
            {[
              { label: "FOIR", value: `${Math.round(result.foir * 100)}%`, color: "var(--accent-green)" },
              { label: "Expected Profit", value: `₹${result.expected_profit.toLocaleString()}`, color: "var(--accent-green)" },
              { label: "Profit Tier", value: result.profit_tier, color: "var(--accent-green)" },
              { label: "Recommended Amount", value: `₹${result.recommended_amount.toLocaleString()}`, color: "var(--accent-amber)" },
              { label: "Rate Offered", value: `${result.rate_offered}%`, color: "var(--accent-cyan)" },
              { label: "App ID", value: result.application_id, color: "var(--text-secondary)" },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.label}</span>
                <span style={{ fontSize: 12, fontFamily: "var(--font-body)", color: item.color, fontWeight: 600 }}>{item.value}</span>
              </div>
            ))}
          </div>

          {/* Risk reasons */}
          <div className="card fade-up fade-up-3">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Top Risk Factors</div>
            {result.top_risk_reasons.map((r, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border-subtle)", alignItems: "center" }}>
                <span style={{ fontSize: 10, width: 20, height: 20, borderRadius: "50%", background: "rgba(232,68,94,0.12)", color: "var(--accent-red)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{r}</span>
              </div>
            ))}
          </div>

          {/* Counterfactuals */}
          <div className="fade-up fade-up-4">
            <CounterfactualPanel counterfactuals={result.counterfactuals} />
          </div>

          <button className="btn btn-secondary fade-up" onClick={handleReset} style={{ justifyContent: "center" }}>
            ⊕ New Application
          </button>
        </div>
      )}
    </div>
  );
}
