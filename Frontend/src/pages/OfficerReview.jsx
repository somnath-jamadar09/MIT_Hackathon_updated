import { useState } from "react";
import CounterfactualPanel from "../components/shared/CounterfactualPanel";
import RiskGauge from "../components/shared/RiskGauge";

const queue = [
  {
    id: "APP-2840", name: "Sunita Rao",    pan: "ABCD*****1", income: 45000, employment: "Self Employed",
    purpose: "Business", queued: "8m ago", urgency: "normal",
    pd: 0.41, risk_tier: "AMBER", confidence_score: 0.68, confidence_tier: "MEDIUM",
    foir: 0.47, recommended_amount: 100000, rate_band: [12.5, 17.0], rate_offered: 14.5, tenure: 36,
    existing_emis: 8500, net_income: 45000,
    expected_profit: 6200, profit_tier: "POSITIVE", minimum_viable_rate: null,
    risk_reasons: ["Self-employment income variability", "FOIR 47% near cap", "Loan purpose: business (higher risk)", "Credit history 18 months"],
    counterfactuals: [
      { feature: "existing_emi_monthly", current_value: 8500, required_value: 6000, delta: -2500, delta_unit: "INR/month", message: "Reduce existing EMI by ₹2,500/month → FOIR drops to 41% (GREEN tier)", feasibility: "HIGH" },
      { feature: "loan_amount", current_value: 100000, required_value: 75000, delta: -25000, delta_unit: "INR", message: "Apply for ₹75,000 instead → within repayment capacity", feasibility: "HIGH" },
    ],
    docs_pending: ["Latest 3-month bank statement", "GST return FY2025"],
  },
  {
    id: "APP-2837", name: "Karthik Nair", pan: "EFGH*****3", income: 62000, employment: "Salaried",
    purpose: "Personal", queued: "31m ago", urgency: "watch",
    pd: 0.33, risk_tier: "AMBER", confidence_score: 0.45, confidence_tier: "LOW",
    foir: 0.39, recommended_amount: 180000, rate_band: [11.5, 16.0], rate_offered: 13.0, tenure: 48,
    existing_emis: 14000, net_income: 62000,
    expected_profit: 11200, profit_tier: "POSITIVE", minimum_viable_rate: null,
    risk_reasons: ["Low confidence score: 0.45 (model uncertainty)", "Missing UPI data", "Short employment tenure"],
    counterfactuals: [
      { feature: "existing_emi_monthly", current_value: 14000, required_value: 11000, delta: -3000, delta_unit: "INR/month", message: "Reduce existing EMI by ₹3,000/month → FOIR improves significantly", feasibility: "MEDIUM" },
    ],
    docs_pending: ["UPI transaction statement (3 months)", "Salary slip November 2025"],
  },
];

const OVERRIDE_REASONS = ["ADDITIONAL_DOCS_PROVIDED", "RELATIONSHIP_BANKING", "MANAGEMENT_OVERRIDE", "POLICY_EXCEPTION", "DATA_ERROR"];

export default function OfficerReview() {
  const [selectedId, setSelectedId] = useState(queue[0].id);
  const [overrideDecision, setOverrideDecision] = useState("");
  const [overrideReason, setOverrideReason] = useState("");
  const [officerNotes, setOfficerNotes] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editRate, setEditRate] = useState("");
  const [docsChecked, setDocsChecked] = useState({});
  const [submitted, setSubmitted] = useState({});

  const selected = queue.find((q) => q.id === selectedId);

  const handleSubmit = () => {
    if (!overrideDecision || !overrideReason || officerNotes.length < 20) return;
    setSubmitted((s) => ({ ...s, [selectedId]: true }));
  };

  const canOverrideReject = true; // senior_credit_officer role

  return (
    <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 20 }}>
      {/* Queue list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: "var(--text-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>
          Review Queue ({queue.length})
        </div>
        {queue.map((item) => (
          <button key={item.id} onClick={() => setSelectedId(item.id)}
            style={{
              textAlign: "left", background: selectedId === item.id ? "var(--bg-elevated)" : "var(--bg-card)",
              border: `1px solid ${selectedId === item.id ? "var(--accent-amber)" : "var(--border-subtle)"}`,
              borderRadius: "var(--radius-md)", padding: "14px 16px", cursor: "pointer", width: "100%",
              transition: "all 0.18s",
            }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>{item.name}</span>
              <span style={{ fontSize: 10, color: submitted[item.id] ? "var(--accent-green)" : "var(--text-muted)" }}>
                {submitted[item.id] ? "✓ Done" : item.queued}
              </span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 6 }}>{item.id} · {item.purpose}</div>
            <div style={{ display: "flex", gap: 6 }}>
              <span className={`badge badge-${item.risk_tier === "GREEN" ? "green" : item.risk_tier === "RED" ? "red" : "amber"}`}>PD {Math.round(item.pd * 100)}%</span>
              <span className={`badge badge-${item.confidence_tier === "HIGH" ? "green" : item.confidence_tier === "LOW" ? "red" : "amber"}`}>{item.confidence_tier} conf</span>
            </div>
          </button>
        ))}

        {/* SLA reminder */}
        <div style={{ padding: "12px 14px", background: "rgba(232,68,94,0.06)", border: "1px solid rgba(232,68,94,0.2)", borderRadius: "var(--radius-md)", marginTop: 4 }}>
          <div style={{ fontSize: 11, color: "var(--accent-red)", fontWeight: 600, marginBottom: 4 }}>⏱ SLA Alert</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>All items must be reviewed within 24h. Escalation after 12h of inactivity.</div>
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {submitted[selected.id] ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 60, gap: 16, background: "var(--bg-card)", borderRadius: "var(--radius-lg)", border: "1px solid var(--border-subtle)" }}>
              <div style={{ fontSize: 48, color: "var(--accent-green)" }}>✓</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20 }}>Decision Recorded</div>
              <div style={{ color: "var(--text-muted)", fontSize: 13 }}>Override audit logged successfully for {selected.id}</div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="card fade-up" style={{ padding: "18px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18 }}>{selected.name}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>{selected.id} · PAN: {selected.pan} · {selected.employment} · ₹{selected.income.toLocaleString()}/mo</div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span className="badge badge-amber">HUMAN REVIEW</span>
                    <span className={`badge badge-${selected.confidence_tier === "LOW" ? "red" : "amber"}`}>{selected.confidence_tier} CONFIDENCE</span>
                  </div>
                </div>
              </div>

              {/* Main grid */}
              <div style={{ display: "grid", gridTemplateColumns: "200px 1fr 1fr", gap: 16 }}>
                {/* Gauge */}
                <div className="card fade-up fade-up-1" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <RiskGauge pd={selected.pd} confidenceScore={selected.confidence_score} confidenceTier={selected.confidence_tier} riskTier={selected.risk_tier} />
                </div>

                {/* ML Score panel */}
                <div className="card fade-up fade-up-2">
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, marginBottom: 14 }}>ML Score Details</div>
                  {[
                    ["Probability of Default", `${Math.round(selected.pd * 100)}%`, "var(--accent-amber)"],
                    ["Risk Tier", selected.risk_tier, "var(--accent-amber)"],
                    ["Confidence Score", selected.confidence_score.toFixed(2), selected.confidence_tier === "LOW" ? "var(--accent-red)" : "var(--accent-green)"],
                    ["Confidence Tier", selected.confidence_tier, selected.confidence_tier === "LOW" ? "var(--accent-red)" : "var(--accent-amber)"],
                    ["FOIR", `${Math.round(selected.foir * 100)}%`, selected.foir < 0.4 ? "var(--accent-green)" : "var(--accent-amber)"],
                  ].map(([l, v, c]) => (
                    <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{l}</span>
                      <span style={{ fontSize: 12, color: c, fontWeight: 600, fontFamily: "var(--font-body)" }}>{v}</span>
                    </div>
                  ))}
                </div>

                {/* Profit panel */}
                <div className="card fade-up fade-up-2">
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, marginBottom: 14 }}>Profit Summary</div>
                  {[
                    ["Expected Profit", `₹${selected.expected_profit.toLocaleString()}`, "var(--accent-green)"],
                    ["Profit Tier", selected.profit_tier, "var(--accent-green)"],
                    ["Min Viable Rate", selected.minimum_viable_rate ? `${selected.minimum_viable_rate}%` : "N/A", "var(--text-secondary)"],
                    ["Rate Offered", `${selected.rate_offered}%`, "var(--accent-cyan)"],
                    ["Rate Band", `${selected.rate_band[0]}% – ${selected.rate_band[1]}%`, "var(--text-secondary)"],
                  ].map(([l, v, c]) => (
                    <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                      <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{l}</span>
                      <span style={{ fontSize: 12, color: c, fontWeight: 600, fontFamily: "var(--font-body)" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk reasons + docs */}
              <div className="grid-2">
                <div className="card fade-up fade-up-3">
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, marginBottom: 12 }}>Top Risk Reasons</div>
                  {selected.risk_reasons.map((r, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                      <span style={{ fontSize: 10, minWidth: 20, height: 20, borderRadius: "50%", background: "rgba(232,68,94,0.12)", color: "var(--accent-red)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{i + 1}</span>
                      <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{r}</span>
                    </div>
                  ))}
                </div>

                <div className="card fade-up fade-up-3">
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, marginBottom: 12 }}>Document Checklist</div>
                  {selected.docs_pending.map((doc, i) => (
                    <label key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border-subtle)", cursor: "pointer" }}>
                      <input type="checkbox" checked={!!docsChecked[`${selected.id}-${i}`]}
                        onChange={(e) => setDocsChecked((d) => ({ ...d, [`${selected.id}-${i}`]: e.target.checked }))}
                        style={{ accentColor: "var(--accent-amber)", width: 15, height: 15 }} />
                      <span style={{ fontSize: 12, color: docsChecked[`${selected.id}-${i}`] ? "var(--accent-green)" : "var(--text-secondary)", textDecoration: docsChecked[`${selected.id}-${i}`] ? "line-through" : "none" }}>{doc}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Counterfactuals */}
              <div className="fade-up fade-up-4">
                <CounterfactualPanel counterfactuals={selected.counterfactuals} />
              </div>

              {/* Editable override fields */}
              <div className="card fade-up">
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Officer Decision</div>

                <div className="grid-2" style={{ marginBottom: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Loan Amount (editable) — max ₹{selected.recommended_amount.toLocaleString()}</label>
                    <input className="form-input" type="number" placeholder={selected.recommended_amount}
                      value={editAmount} onChange={(e) => setEditAmount(e.target.value)}
                      min={10000} max={selected.recommended_amount} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Interest Rate — band: {selected.rate_band[0]}% – {selected.rate_band[1]}%</label>
                    <input className="form-input" type="number" step="0.25" placeholder={selected.rate_offered}
                      value={editRate} onChange={(e) => setEditRate(e.target.value)}
                      min={selected.rate_band[0]} max={selected.rate_band[1]} />
                  </div>
                </div>

                <div className="grid-2" style={{ marginBottom: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Decision Override</label>
                    <select className="form-input" value={overrideDecision} onChange={(e) => setOverrideDecision(e.target.value)}>
                      <option value="">Select decision...</option>
                      <option value="APPROVE">✓ Approve</option>
                      <option value="REJECT" disabled={!canOverrideReject}>✕ Reject {!canOverrideReject ? "(senior role required)" : ""}</option>
                      <option value="REQUEST_MORE_DOCS">◎ Request More Docs</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Override Reason</label>
                    <select className="form-input" value={overrideReason} onChange={(e) => setOverrideReason(e.target.value)}>
                      <option value="">Select reason...</option>
                      {OVERRIDE_REASONS.map((r) => <option key={r} value={r}>{r.replace(/_/g, " ")}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 20 }}>
                  <label className="form-label">Officer Notes (min 20 chars) — {officerNotes.length}/500</label>
                  <textarea className="form-input" rows={3} maxLength={500}
                    placeholder="Add your assessment notes here. This is required for audit..."
                    value={officerNotes} onChange={(e) => setOfficerNotes(e.target.value)}
                    style={{ resize: "vertical", fontFamily: "var(--font-body)" }} />
                  {officerNotes.length > 0 && officerNotes.length < 20 && (
                    <span style={{ fontSize: 11, color: "var(--accent-red)" }}>Minimum 20 characters required</span>
                  )}
                </div>

                <div style={{ display: "flex", gap: 12 }}>
                  <button className="btn btn-primary" onClick={handleSubmit}
                    disabled={!overrideDecision || !overrideReason || officerNotes.length < 20}
                    style={{ opacity: (!overrideDecision || !overrideReason || officerNotes.length < 20) ? 0.4 : 1 }}>
                    Submit Decision
                  </button>
                  <button className="btn btn-secondary">Request More Info</button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
