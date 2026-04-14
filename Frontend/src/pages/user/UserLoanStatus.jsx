import { useState } from "react";

const applications = [
  {
    id: "APP-2842",
    purpose: "Home Renovation",
    amount: 200000,
    tenure: 36,
    rate: 13.5,
    applied: "Apr 13, 2026",
    status: "HUMAN_REVIEW",
    pd: 0.23,
    pd_tier: "AMBER",
    confidence: 0.74,
    confidence_tier: "MEDIUM",
    foir: 0.42,
    expected_profit: 14800,
    emi: 6778,
    risk_reasons: [
      "FOIR borderline: 42% (cap 50%)",
      "Credit history < 24 months",
      "Existing EMI burden elevated",
      "Employment tenure < 2 years",
    ],
    docs_pending: ["3-month bank statement", "Latest salary slip"],
    docs_submitted: ["PAN Card", "Aadhaar", "Form 16"],
    officer_note: "Under review — awaiting additional income documents.",
  },
  {
    id: "APP-2840",
    purpose: "Business Loan",
    amount: 100000,
    tenure: 36,
    rate: 14.5,
    applied: "Apr 12, 2026",
    status: "HUMAN_REVIEW",
    pd: 0.41,
    pd_tier: "AMBER",
    confidence: 0.68,
    confidence_tier: "MEDIUM",
    foir: 0.47,
    expected_profit: 6200,
    emi: 3441,
    risk_reasons: [
      "Self-employment income variability",
      "FOIR 47% near cap",
      "Business loan: higher risk segment",
      "Credit history 18 months only",
    ],
    docs_pending: ["GST return FY2025", "Latest 3-month bank statement"],
    docs_submitted: ["PAN Card", "Business registration certificate"],
    officer_note: "Requested GST returns for income verification.",
  },
  {
    id: "APP-2838",
    purpose: "Personal Loan",
    amount: 80000,
    tenure: 24,
    rate: 11.0,
    applied: "Apr 10, 2026",
    status: "AUTO_APPROVE",
    pd: 0.19,
    pd_tier: "GREEN",
    confidence: 0.89,
    confidence_tier: "HIGH",
    foir: 0.34,
    expected_profit: 8900,
    emi: 3709,
    risk_reasons: [],
    docs_pending: [],
    docs_submitted: ["PAN Card", "Aadhaar", "Salary slip", "Bank statement"],
    officer_note: "Auto-approved by AI engine. Disbursed Apr 11, 2026.",
  },
];

const statusConfig = {
  AUTO_APPROVE: { label: "Approved & Disbursed", color: "var(--accent-green)", bg: "rgba(34,200,126,0.10)", border: "rgba(34,200,126,0.25)", icon: "✓" },
  AUTO_REJECT:  { label: "Not Approved",         color: "var(--accent-red)",   bg: "rgba(232,68,94,0.10)",  border: "rgba(232,68,94,0.25)",  icon: "✕" },
  HUMAN_REVIEW: { label: "Under Review",         color: "var(--accent-amber)", bg: "rgba(245,166,35,0.10)", border: "rgba(245,166,35,0.25)", icon: "◎" },
};

const tierColor = { GREEN: "var(--accent-green)", AMBER: "var(--accent-amber)", RED: "var(--accent-red)" };
const confColor = { HIGH: "var(--accent-green)", MEDIUM: "var(--accent-amber)", LOW: "var(--accent-red)" };

export default function UserLoanStatus() {
  const [selectedId, setSelectedId] = useState(applications[0].id);
  const app = applications.find((a) => a.id === selectedId);
  const sc = statusConfig[app.status];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "290px 1fr", gap: 20 }}>
      {/* Application list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, color: "var(--text-muted)", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 4 }}>
          Your Applications ({applications.length})
        </div>
        {applications.map((a) => {
          const s = statusConfig[a.status];
          const isActive = a.id === selectedId;
          return (
            <button key={a.id} onClick={() => setSelectedId(a.id)}
              style={{
                textAlign: "left", cursor: "pointer", width: "100%",
                background: isActive ? "var(--bg-elevated)" : "var(--bg-card)",
                border: `1px solid ${isActive ? "var(--accent-amber)" : "var(--border-subtle)"}`,
                borderRadius: "var(--radius-md)", padding: "14px 16px",
                transition: "all 0.18s",
              }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, color: "var(--text-primary)" }}>{a.purpose}</div>
                <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--text-primary)" }}>₹{(a.amount / 1000).toFixed(0)}K</div>
              </div>
              <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 6 }}>{a.id} · {a.applied}</div>
              <span style={{ fontSize: 10, padding: "2px 9px", borderRadius: 12, background: s.bg, color: s.color, fontWeight: 600 }}>
                {s.icon} {s.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Status banner */}
        <div style={{ padding: "20px 24px", borderRadius: "var(--radius-lg)", background: sc.bg, border: `1px solid ${sc.border}`, display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: sc.color + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: sc.color, fontWeight: 700 }}>
            {sc.icon}
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: sc.color }}>{sc.label}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{app.officer_note}</div>
          </div>
        </div>

        {/* Key metrics */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {[
            { label: "Loan Amount",    value: `₹${app.amount.toLocaleString()}`,  color: "var(--text-primary)" },
            { label: "Interest Rate",  value: `${app.rate}% p.a.`,               color: "var(--accent-cyan)" },
            { label: "EMI (Monthly)",  value: `₹${app.emi.toLocaleString()}`,     color: "var(--accent-amber)" },
            { label: "Tenure",         value: `${app.tenure} months`,             color: "var(--text-secondary)" },
            { label: "Risk Tier",      value: app.pd_tier,                        color: tierColor[app.pd_tier] },
            { label: "AI Confidence",  value: app.confidence_tier,                color: confColor[app.confidence_tier] },
          ].map(({ label, value, color }) => (
            <div key={label} className="card" style={{ padding: "16px 18px" }}>
              <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Documents grid */}
        <div className="grid-2">
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, marginBottom: 14 }}>
              ✓ Documents Submitted
            </div>
            {app.docs_submitted.map((doc, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                <span style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(34,200,126,0.12)", color: "var(--accent-green)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>✓</span>
                <span style={{ fontSize: 12, color: "var(--accent-green)" }}>{doc}</span>
              </div>
            ))}
          </div>
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, marginBottom: 14 }}>
              ⏳ Documents Pending
            </div>
            {app.docs_pending.length === 0 ? (
              <div style={{ fontSize: 12, color: "var(--accent-green)", padding: "10px 0" }}>All documents received ✓</div>
            ) : app.docs_pending.map((doc, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                <span style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(245,166,35,0.12)", color: "var(--accent-amber)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>!</span>
                <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{doc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Risk reasons (for non-approved) */}
        {app.risk_reasons.length > 0 && (
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>Why is this in review?</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 14 }}>The AI identified these factors affecting your application</div>
            {app.risk_reasons.map((r, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                <span style={{ fontSize: 10, minWidth: 20, height: 20, borderRadius: "50%", background: "rgba(232,68,94,0.12)", color: "var(--accent-red)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{i + 1}</span>
                <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{r}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
