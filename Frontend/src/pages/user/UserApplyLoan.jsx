import { useState } from "react";

const initialForm = {
  applicant_name: "",
  pan: "",
  income_monthly: "",
  employment_type: "salaried",
  loan_amount: "",
  loan_purpose: "personal",
  tenure_months: "36",
  existing_emi: "",
  cibil_score: "",
};

const purposeOptions = [
  { value: "personal",     label: "Personal Loan" },
  { value: "home",         label: "Home Renovation" },
  { value: "education",    label: "Education" },
  { value: "business",     label: "Business Loan" },
  { value: "medical",      label: "Medical Emergency" },
  { value: "vehicle",      label: "Vehicle Purchase" },
];

const mockResult = {
  application_id: "APP-2843",
  decision: "HUMAN_REVIEW",
  pd: 0.27,
  risk_tier: "AMBER",
  confidence_score: 0.71,
  confidence_tier: "MEDIUM",
  foir: 0.44,
  recommended_amount: 150000,
  rate_offered: 13.25,
  expected_profit: 12400,
  estimated_emi: 5086,
  message: "Your application has been submitted and is under review by our credit team. You will be notified within 24 hours.",
  tips: [
    "Reduce your existing EMI by ₹2,000/month to improve your FOIR score",
    "Uploading 3 months of UPI statements can strengthen your cash-flow assessment",
    "Considering ₹1,50,000 instead of ₹2,00,000 increases approval likelihood",
  ],
};

const decisionConfig = {
  AUTO_APPROVE: {
    icon: "✓", label: "Congratulations! Loan Approved",
    sub: "Your loan has been approved. Disbursement will happen in 1–2 business days.",
    color: "var(--accent-green)", bg: "rgba(34,200,126,0.10)", border: "rgba(34,200,126,0.3)",
  },
  AUTO_REJECT: {
    icon: "✕", label: "Application Not Approved",
    sub: "We're unable to approve your loan at this time. Please review the suggestions below.",
    color: "var(--accent-red)", bg: "rgba(232,68,94,0.10)", border: "rgba(232,68,94,0.3)",
  },
  HUMAN_REVIEW: {
    icon: "◎", label: "Application Under Review",
    sub: "Our credit team is reviewing your application. You'll hear back within 24 hours.",
    color: "var(--accent-amber)", bg: "rgba(245,166,35,0.10)", border: "rgba(245,166,35,0.3)",
  },
};

export default function UserApplyLoan() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setResult(mockResult); setLoading(false); }, 1800);
  };

  const handleReset = () => { setResult(null); setForm(initialForm); setStep(1); };

  const isStep1Valid = form.applicant_name && form.pan && form.income_monthly && form.employment_type;
  const isStep2Valid = form.loan_amount && form.loan_purpose && form.tenure_months;

  const dc = result ? decisionConfig[result.decision] : null;

  return (
    <div style={{ maxWidth: result ? "100%" : 720, margin: "0 auto" }}>
      {!result ? (
        <div className="card fade-up">
          {/* Step indicator */}
          <div style={{ display: "flex", gap: 0, marginBottom: 28 }}>
            {["Personal Info", "Loan Details", "Submit"].map((s, i) => {
              const sNum = i + 1;
              const active = step === sNum;
              const done = step > sNum;
              return (
                <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                      background: done ? "var(--accent-green)" : active ? "var(--accent-amber)" : "var(--bg-elevated)",
                      color: done ? "#080c14" : active ? "#080c14" : "var(--text-muted)",
                      fontSize: 12, fontWeight: 700, flexShrink: 0,
                    }}>
                      {done ? "✓" : sNum}
                    </div>
                    <span style={{ fontSize: 12, fontFamily: "var(--font-display)", fontWeight: 600, color: active ? "var(--text-primary)" : "var(--text-muted)" }}>{s}</span>
                  </div>
                  {i < 2 && <div style={{ flex: 1, height: 1, background: "var(--border-subtle)", margin: "0 12px" }} />}
                </div>
              );
            })}
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Personal Information</div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" placeholder="As per PAN card" value={form.applicant_name} onChange={(e) => update("applicant_name", e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">PAN Number</label>
                  <input className="form-input" placeholder="ABCDE1234F" value={form.pan} onChange={(e) => update("pan", e.target.value.toUpperCase())} maxLength={10} />
                </div>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Monthly Net Income (₹)</label>
                  <input className="form-input" type="number" placeholder="50000" value={form.income_monthly} onChange={(e) => update("income_monthly", e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Employment Type</label>
                  <select className="form-input" value={form.employment_type} onChange={(e) => update("employment_type", e.target.value)}>
                    <option value="salaried">Salaried</option>
                    <option value="self_employed">Self Employed</option>
                    <option value="business">Business Owner</option>
                  </select>
                </div>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Existing Monthly EMI (₹) — enter 0 if none</label>
                  <input className="form-input" type="number" placeholder="0" value={form.existing_emi} onChange={(e) => update("existing_emi", e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">CIBIL Score (approx)</label>
                  <input className="form-input" type="number" placeholder="720" min={300} max={900} value={form.cibil_score} onChange={(e) => update("cibil_score", e.target.value)} />
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button className="btn btn-primary" onClick={() => setStep(2)} disabled={!isStep1Valid} style={{ opacity: !isStep1Valid ? 0.4 : 1 }}>
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Loan Details</div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Loan Purpose</label>
                  <select className="form-input" value={form.loan_purpose} onChange={(e) => update("loan_purpose", e.target.value)}>
                    {purposeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Loan Amount (₹)</label>
                  <input className="form-input" type="number" placeholder="150000" min={10000} max={5000000} value={form.loan_amount} onChange={(e) => update("loan_amount", e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Repayment Tenure</label>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {["12", "24", "36", "48", "60"].map((t) => (
                    <button key={t} onClick={() => update("tenure_months", t)}
                      style={{
                        padding: "8px 20px", borderRadius: 20, cursor: "pointer", fontSize: 12,
                        background: form.tenure_months === t ? "var(--accent-amber)" : "var(--bg-elevated)",
                        color: form.tenure_months === t ? "#080c14" : "var(--text-secondary)",
                        border: `1px solid ${form.tenure_months === t ? "var(--accent-amber)" : "var(--border-subtle)"}`,
                        fontWeight: form.tenure_months === t ? 700 : 400,
                        transition: "all 0.18s",
                      }}>
                      {t}m
                    </button>
                  ))}
                </div>
              </div>

              {/* FOIR preview */}
              {form.income_monthly && form.existing_emi && form.loan_amount && (
                <div style={{ padding: "14px 18px", background: "var(--bg-elevated)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 6 }}>Estimated FOIR Preview</div>
                  {(() => {
                    const inc = parseFloat(form.income_monthly) || 1;
                    const existEmi = parseFloat(form.existing_emi) || 0;
                    const amt = parseFloat(form.loan_amount) || 0;
                    const months = parseFloat(form.tenure_months) || 36;
                    const newEmi = (amt * 0.01 * (1 + months / 120));
                    const foir = (existEmi + newEmi) / inc;
                    const foirPct = Math.min(foir * 100, 100).toFixed(1);
                    const color = foir < 0.4 ? "var(--accent-green)" : foir < 0.5 ? "var(--accent-amber)" : "var(--accent-red)";
                    return (
                      <>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                          <span style={{ fontSize: 13, fontFamily: "var(--font-display)", fontWeight: 700, color }}>FOIR: {foirPct}%</span>
                          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Target: &lt;50%</span>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${Math.min(foir * 100, 100)}%`, background: color }} />
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                <button className="btn btn-secondary" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-primary" onClick={() => setStep(3)} disabled={!isStep2Valid} style={{ opacity: !isStep2Valid ? 0.4 : 1 }}>
                  Review & Submit →
                </button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Review Your Application</div>
              <div style={{ background: "var(--bg-elevated)", borderRadius: "var(--radius-md)", padding: "18px 20px" }}>
                {[
                  ["Name", form.applicant_name],
                  ["PAN", form.pan],
                  ["Monthly Income", `₹${parseFloat(form.income_monthly || 0).toLocaleString()}`],
                  ["Employment", form.employment_type.replace("_", " ")],
                  ["Existing EMI", `₹${parseFloat(form.existing_emi || 0).toLocaleString()}/month`],
                  ["Loan Purpose", purposeOptions.find((o) => o.value === form.loan_purpose)?.label],
                  ["Loan Amount", `₹${parseFloat(form.loan_amount || 0).toLocaleString()}`],
                  ["Tenure", `${form.tenure_months} months`],
                ].map(([l, v]) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{l}</span>
                    <span style={{ fontSize: 12, color: "var(--text-primary)", fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>

              <div style={{ padding: "12px 16px", background: "rgba(245,166,35,0.06)", borderRadius: "var(--radius-md)", border: "1px solid rgba(245,166,35,0.2)", fontSize: 11, color: "var(--text-muted)", lineHeight: 1.7 }}>
                By submitting, you consent to LoanGuard AI processing your information for credit assessment. Your data is encrypted and handled per RBI data privacy guidelines.
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <button className="btn btn-secondary" onClick={() => setStep(2)}>← Back</button>
                <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}
                  style={{ minWidth: 160, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  {loading ? (
                    <>
                      <span style={{ width: 14, height: 14, border: "2px solid rgba(0,0,0,0.2)", borderTopColor: "#000", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
                      Analysing...
                    </>
                  ) : "Submit Application ✓"}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Result */
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Decision banner */}
          <div style={{ padding: "24px 28px", borderRadius: "var(--radius-lg)", background: dc.bg, border: `1px solid ${dc.border}`, display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: dc.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, color: dc.color, fontWeight: 700, flexShrink: 0 }}>
              {dc.icon}
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, color: dc.color }}>{dc.label}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{dc.sub}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>Application ID: <span style={{ color: "var(--accent-cyan)" }}>{result.application_id}</span></div>
            </div>
          </div>

          {/* Summary metrics */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {[
              { label: "Recommended Amount", value: `₹${result.recommended_amount.toLocaleString()}`, color: "var(--accent-amber)" },
              { label: "Interest Rate Offered", value: `${result.rate_offered}%`, color: "var(--accent-cyan)" },
              { label: "Estimated EMI", value: `₹${result.estimated_emi.toLocaleString()}/mo`, color: "var(--accent-green)" },
            ].map(({ label, value, color }) => (
              <div key={label} className="card" style={{ padding: "16px 18px" }}>
                <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Improvement tips */}
          {result.tips?.length > 0 && (
            <div className="card">
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>💡 How to Improve Your Chances</div>
              {result.tips.map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < result.tips.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
                  <span style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(245,166,35,0.12)", color: "var(--accent-amber)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                  <span style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.7 }}>{t}</span>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn btn-secondary" onClick={handleReset}>Submit Another Application</button>
          </div>
        </div>
      )}
    </div>
  );
}
