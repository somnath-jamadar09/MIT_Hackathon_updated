import { useState } from "react";

const modelMetrics = [
  { name: "AUROC",               current: 0.891, baseline: 0.883, threshold: 0.85,  status: "HEALTHY" },
  { name: "KS Statistic",        current: 0.412, baseline: 0.408, threshold: 0.35,  status: "HEALTHY" },
  { name: "Gini Coefficient",    current: 0.782, baseline: 0.766, threshold: 0.70,  status: "HEALTHY" },
  { name: "PSI (Feature Drift)", current: 0.082, baseline: 0.050, threshold: 0.10,  status: "WATCH"   },
  { name: "Log Loss",            current: 0.289, baseline: 0.301, threshold: 0.40,  status: "HEALTHY" },
  { name: "Brier Score",         current: 0.118, baseline: 0.124, threshold: 0.20,  status: "HEALTHY" },
];

const fairnessMetrics = [
  { group: "Gender: Female",      approvalRate: 61.4, majority: 62.4, gap: -1.0, status: "OK",    proxy: false },
  { group: "Region: Northeast",   approvalRate: 58.2, majority: 62.4, gap: -4.2, status: "OK",    proxy: false },
  { group: "Employment: Gig",     approvalRate: 44.1, majority: 62.4, gap: -18.3,status: "ALERT", proxy: false },
  { group: "Income: Low (<25K)",  approvalRate: 38.7, majority: 62.4, gap: -23.7,status: "ALERT", proxy: true  },
];

const proxyFeatures = [
  { feature: "pin_code_area",       correlation: 0.74, protected: "region", action: "FLAGGED" },
  { feature: "primary_language",    correlation: 0.68, protected: "region", action: "MONITOR" },
  { feature: "employer_name_hash",  correlation: 0.51, protected: "caste",  action: "MONITOR" },
];

const driftFeatures = [
  { feature: "income_monthly",     psi: 0.04, status: "stable" },
  { feature: "cibil_score",        psi: 0.06, status: "stable" },
  { feature: "existing_emi",       psi: 0.09, status: "watch"  },
  { feature: "upi_txn_monthly",    psi: 0.13, status: "drift"  },
  { feature: "loan_amount",        psi: 0.03, status: "stable" },
  { feature: "tenure_months",      psi: 0.05, status: "stable" },
];

const statusColor = (s) => ({
  HEALTHY: "var(--accent-green)", WATCH: "var(--accent-amber)", ALERT: "var(--accent-red)",
  stable: "var(--accent-green)", watch: "var(--accent-amber)", drift: "var(--accent-red)",
  OK: "var(--accent-green)", FLAGGED: "var(--accent-red)", MONITOR: "var(--accent-amber)",
}[s] || "var(--text-secondary)");

export default function ModelMonitoring() {
  const [activeTab, setActiveTab] = useState("performance");

  const tabs = [
    { id: "performance", label: "Model Performance" },
    { id: "fairness",    label: "Fairness & Bias" },
    { id: "drift",       label: "Feature Drift" },
    { id: "fallback",    label: "Fallback Scorer" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Summary cards */}
      <div className="grid-4 fade-up">
        {[
          { label: "Model Version",       value: "XGBoost v2.1", sub: "Deployed Apr 2026",  color: "var(--accent-cyan)"   },
          { label: "Last Retrained",       value: "8 days ago",  sub: "Apr 3, 2026",         color: "var(--accent-green)"  },
          { label: "Drift Alert",          value: "1 Feature",   sub: "upi_txn_monthly PSI>0.10", color: "var(--accent-amber)" },
          { label: "Fairness Alert",       value: "2 Groups",    sub: "Gap >10pp threshold", color: "var(--accent-red)"    },
        ].map((c, i) => (
          <div key={i} className="card" style={{ borderTop: `2px solid ${c.color}` }}>
            <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>{c.label}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Tab bar */}
      <div style={{ display: "flex", gap: 0, borderBottom: "1px solid var(--border-subtle)" }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            padding: "12px 20px", border: "none", cursor: "pointer", fontFamily: "var(--font-body)",
            fontSize: 12, background: "transparent",
            color: activeTab === t.id ? "var(--accent-amber)" : "var(--text-muted)",
            borderBottom: activeTab === t.id ? "2px solid var(--accent-amber)" : "2px solid transparent",
            transition: "all 0.18s", marginBottom: -1,
          }}>{t.label}</button>
        ))}
      </div>

      {/* Performance tab */}
      {activeTab === "performance" && (
        <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Model Performance Metrics</div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Metric", "Current", "Baseline (v1)", "Threshold", "Δ", "Status"].map((h) => (
                    <th key={h} style={{ fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "0 16px 12px 0", letterSpacing: "0.07em", textTransform: "uppercase", borderBottom: "1px solid var(--border-subtle)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {modelMetrics.map((m, i) => {
                  const delta = (m.current - m.baseline).toFixed(3);
                  const isGood = parseFloat(delta) >= 0;
                  return (
                    <tr key={i}>
                      <td style={{ padding: "14px 16px 14px 0", fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>{m.name}</td>
                      <td style={{ padding: "14px 16px 14px 0", fontSize: 13, fontFamily: "var(--font-body)", color: statusColor(m.status), fontWeight: 700 }}>{m.current}</td>
                      <td style={{ padding: "14px 16px 14px 0", fontSize: 13, fontFamily: "var(--font-body)", color: "var(--text-secondary)" }}>{m.baseline}</td>
                      <td style={{ padding: "14px 16px 14px 0", fontSize: 13, fontFamily: "var(--font-body)", color: "var(--text-muted)" }}>{m.threshold}</td>
                      <td style={{ padding: "14px 16px 14px 0", fontSize: 12, color: isGood ? "var(--accent-green)" : "var(--accent-red)", fontWeight: 600 }}>{isGood ? "+" : ""}{delta}</td>
                      <td style={{ padding: "14px 0 14px 0" }}>
                        <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 12, color: statusColor(m.status), background: statusColor(m.status) + "18", fontWeight: 600 }}>{m.status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Calibration info */}
          <div className="card" style={{ display: "flex", gap: 20 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Calibration</div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.7 }}>
                Model is well-calibrated. Predicted PD at <span style={{ color: "var(--accent-amber)" }}>0.30 → actual default rate: 29.4%</span>.
                Platt scaling applied post-training. Expected calibration error (ECE): <span style={{ color: "var(--accent-green)" }}>0.018</span>.
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Confidence Engine</div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.7 }}>
                Entropy method active. Mean confidence score: <span style={{ color: "var(--accent-amber)" }}>0.814</span> (HIGH tier avg).
                Low confidence (&lt;0.50) forced 43 applications to HUMAN_REVIEW this month.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fairness tab */}
      {activeTab === "fairness" && (
        <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Demographic Parity Audit</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 18 }}>Alert threshold: &gt;10 percentage points gap vs majority group approval rate (62.4%)</div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Group", "Approval Rate", "vs Majority", "Gap", "Proxy Risk", "Status"].map((h) => (
                    <th key={h} style={{ fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "0 16px 12px 0", letterSpacing: "0.07em", textTransform: "uppercase", borderBottom: "1px solid var(--border-subtle)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fairnessMetrics.map((m, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "14px 16px 14px 0", fontSize: 13, color: "var(--text-primary)" }}>{m.group}</td>
                    <td style={{ padding: "14px 16px 14px 0", fontSize: 13, fontFamily: "var(--font-body)" }}>{m.approvalRate}%</td>
                    <td style={{ padding: "14px 16px 14px 0", fontSize: 13, fontFamily: "var(--font-body)", color: "var(--text-muted)" }}>62.4%</td>
                    <td style={{ padding: "14px 16px 14px 0", fontSize: 13, fontFamily: "var(--font-body)", color: Math.abs(m.gap) > 10 ? "var(--accent-red)" : "var(--accent-green)", fontWeight: 700 }}>
                      {m.gap > 0 ? "+" : ""}{m.gap}pp
                    </td>
                    <td style={{ padding: "14px 16px 14px 0" }}>
                      {m.proxy ? <span className="badge badge-red">PROXY</span> : <span style={{ fontSize: 11, color: "var(--text-muted)" }}>—</span>}
                    </td>
                    <td style={{ padding: "14px 0 14px 0" }}>
                      <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 12, color: statusColor(m.status), background: statusColor(m.status) + "18", fontWeight: 600 }}>{m.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Proxy features */}
          <div className="card">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Proxy Feature Detection</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 18 }}>Features with φ correlation &gt;0.70 to protected attributes are flagged for removal</div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Feature", "Correlation (φ)", "Protected Attribute", "Action"].map((h) => (
                    <th key={h} style={{ fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "0 16px 12px 0", letterSpacing: "0.07em", textTransform: "uppercase", borderBottom: "1px solid var(--border-subtle)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {proxyFeatures.map((p, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "12px 16px 12px 0", fontSize: 12, fontFamily: "var(--font-body)", color: "var(--accent-cyan)" }}>{p.feature}</td>
                    <td style={{ padding: "12px 16px 12px 0", fontSize: 13, fontFamily: "var(--font-body)", color: p.correlation >= 0.70 ? "var(--accent-red)" : "var(--accent-amber)", fontWeight: 700 }}>{p.correlation}</td>
                    <td style={{ padding: "12px 16px 12px 0", fontSize: 12, color: "var(--text-secondary)" }}>{p.protected}</td>
                    <td style={{ padding: "12px 0 12px 0" }}>
                      <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 12, color: statusColor(p.action), background: statusColor(p.action) + "18", fontWeight: 600 }}>{p.action}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: 16, padding: "12px 16px", background: "rgba(245,166,35,0.06)", borderRadius: "var(--radius-md)", border: "1px solid rgba(245,166,35,0.15)" }}>
              <div style={{ fontSize: 12, color: "var(--accent-amber)", fontWeight: 600, marginBottom: 4 }}>⚖ Mitigation Active</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Sample reweighting applied at last training cycle. Post-processing threshold adjustment active for Gig Employment group.</div>
            </div>
          </div>
        </div>
      )}

      {/* Drift tab */}
      {activeTab === "drift" && (
        <div className="card fade-up">
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Feature Drift — Population Stability Index (PSI)</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 20 }}>PSI &lt;0.10 = stable | 0.10–0.25 = moderate drift | &gt;0.25 = significant drift → retrain</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {driftFeatures.map((f) => {
              const maxPsi = 0.30;
              const fillPct = Math.min((f.psi / maxPsi) * 100, 100);
              const color = statusColor(f.status);
              return (
                <div key={f.feature}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, fontFamily: "var(--font-body)", color: "var(--text-secondary)" }}>{f.feature}</span>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ fontSize: 12, fontFamily: "var(--font-body)", fontWeight: 700, color }}>{f.psi.toFixed(2)}</span>
                      <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 10, color, background: color + "18" }}>{f.status.toUpperCase()}</span>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${fillPct}%`, background: color }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 20, padding: "14px 16px", background: "rgba(232,68,94,0.06)", borderRadius: "var(--radius-md)", border: "1px solid rgba(232,68,94,0.2)" }}>
            <div style={{ fontSize: 12, color: "var(--accent-red)", fontWeight: 600, marginBottom: 4 }}>⚠ Drift Alert: upi_txn_monthly</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>PSI = 0.13 exceeds moderate threshold. Distribution shift detected in last 30 days. Scheduled for investigation before next retrain. SHAP impact: feature rank dropped from #3 to #7.</div>
          </div>
        </div>
      )}

      {/* Fallback tab */}
      {activeTab === "fallback" && (
        <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Rule-Based Fallback Scorer</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 16 }}>Activates automatically when ML model is unavailable or confidence &lt;0.30</div>
            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              <span className="badge badge-green">STATUS: STANDBY</span>
              <span className="badge badge-cyan">MODE: AUTO-ACTIVATE</span>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13, marginBottom: 12, color: "var(--text-secondary)" }}>Fallback Rules (FOIR + CIBIL Engine)</div>
            {[
              { rule: "CIBIL ≥ 750 AND FOIR ≤ 40%", outcome: "APPROVE",      color: "var(--accent-green)" },
              { rule: "CIBIL 700–749 AND FOIR ≤ 45%", outcome: "APPROVE",     color: "var(--accent-green)" },
              { rule: "CIBIL 650–699 AND FOIR ≤ 40%", outcome: "HUMAN_REVIEW",color: "var(--accent-amber)" },
              { rule: "CIBIL < 650",                   outcome: "REJECT",      color: "var(--accent-red)"   },
              { rule: "FOIR > 55% (any CIBIL)",        outcome: "REJECT",      color: "var(--accent-red)"   },
              { rule: "Delinquency_ever = TRUE",        outcome: "REJECT",      color: "var(--accent-red)"   },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                <span style={{ fontSize: 12, fontFamily: "var(--font-body)", color: "var(--text-secondary)" }}>{r.rule}</span>
                <span style={{ fontSize: 11, color: r.color, fontWeight: 600 }}>→ {r.outcome}</span>
              </div>
            ))}
          </div>
          <div className="card">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Fallback Usage Stats</div>
            <div className="grid-3">
              {[
                { label: "Times Activated (30d)", value: "3",    sub: "All ML timeout events" },
                { label: "Avg Latency",           value: "42ms", sub: "vs 180ms ML mode"      },
                { label: "Decision Match Rate",   value: "94.1%",sub: "vs ML when back online" },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: "center", padding: "16px", background: "var(--bg-elevated)", borderRadius: "var(--radius-md)" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "var(--accent-cyan)" }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: "var(--text-primary)", marginTop: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 3 }}>{s.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
