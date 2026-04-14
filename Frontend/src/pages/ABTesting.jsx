import { useState } from "react";

const experiments = [
  {
    id: "exp_xgb_v2_vs_v1",
    name: "XGBoost v2.1 vs v1.8",
    status: "RUNNING",
    control: "xgb_v1_2026_01",
    treatment: "xgb_v2_2026_04",
    control_pct: 50,
    treatment_pct: 50,
    start_date: "2026-04-01",
    end_date: "2026-05-01",
    min_sample: 1000,
    metrics: {
      control:   { n: 642, default_rate: 8.4, approval_rate: 61.2, avg_profit: 17200, review_rate: 19.1, avg_confidence: 0.798 },
      treatment: { n: 641, default_rate: 6.9, approval_rate: 63.6, avg_profit: 18900, review_rate: 17.3, avg_confidence: 0.831 },
    },
    p_value: 0.041,
    significant: true,
    approval_delta: 2.4,
  },
  {
    id: "exp_confidence_threshold",
    name: "Confidence Gate: 0.50 vs 0.60",
    status: "COMPLETED",
    control: "conf_gate_0.50",
    treatment: "conf_gate_0.60",
    control_pct: 50,
    treatment_pct: 50,
    start_date: "2026-03-01",
    end_date: "2026-03-31",
    min_sample: 1000,
    metrics: {
      control:   { n: 1204, default_rate: 7.8, approval_rate: 64.1, avg_profit: 16800, review_rate: 18.2, avg_confidence: 0.801 },
      treatment: { n: 1198, default_rate: 7.1, approval_rate: 61.4, avg_profit: 17400, review_rate: 22.6, avg_confidence: 0.844 },
    },
    p_value: 0.029,
    significant: true,
    approval_delta: -2.7,
  },
];

const metricLabels = {
  default_rate:    { label: "Default Rate",        unit: "%",  better: "lower",  format: (v) => `${v}%` },
  approval_rate:   { label: "Approval Rate",       unit: "%",  better: "higher", format: (v) => `${v}%` },
  avg_profit:      { label: "Avg Expected Profit", unit: "₹",  better: "higher", format: (v) => `₹${v.toLocaleString()}` },
  review_rate:     { label: "Human Review Rate",   unit: "%",  better: "lower",  format: (v) => `${v}%` },
  avg_confidence:  { label: "Avg Confidence",      unit: "",   better: "higher", format: (v) => v.toFixed(3) },
};

function isWinner(metric, control, treatment) {
  const m = metricLabels[metric];
  if (m.better === "lower") return treatment < control ? "treatment" : control < treatment ? "control" : "tie";
  return treatment > control ? "treatment" : control > treatment ? "control" : "tie";
}

export default function ABTesting() {
  const [selected, setSelected] = useState(experiments[0].id);
  const [showNewForm, setShowNewForm] = useState(false);

  const exp = experiments.find((e) => e.id === selected);
  const progress = Math.min((exp.metrics.control.n / exp.min_sample) * 100, 100);

  const statusColors = { RUNNING: "var(--accent-amber)", COMPLETED: "var(--accent-green)", PAUSED: "var(--accent-red)" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 10 }}>
          {experiments.map((e) => (
            <button key={e.id} onClick={() => setSelected(e.id)} style={{
              padding: "10px 18px", borderRadius: "var(--radius-md)", border: "none", cursor: "pointer",
              fontFamily: "var(--font-body)", fontSize: 12,
              background: selected === e.id ? "var(--bg-elevated)" : "var(--bg-card)",
              color: selected === e.id ? "var(--text-primary)" : "var(--text-muted)",
              borderBottom: selected === e.id ? `2px solid ${statusColors[e.status]}` : "2px solid transparent",
              transition: "all 0.18s",
            }}>
              <span style={{ marginRight: 8, color: statusColors[e.status] }}>●</span>{e.name}
            </button>
          ))}
        </div>
        <button className="btn btn-primary" onClick={() => setShowNewForm(!showNewForm)}>
          ⊕ New Experiment
        </button>
      </div>

      {/* New Experiment Form */}
      {showNewForm && (
        <div className="card fade-up" style={{ borderColor: "var(--border-accent)" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Configure New Experiment</div>
          <div className="grid-3" style={{ marginBottom: 16 }}>
            <div className="form-group">
              <label className="form-label">Experiment Name</label>
              <input className="form-input" placeholder="e.g. XGBoost v3 vs v2.1" />
            </div>
            <div className="form-group">
              <label className="form-label">Control Model</label>
              <input className="form-input" placeholder="xgb_v2_2026_04" />
            </div>
            <div className="form-group">
              <label className="form-label">Treatment Model</label>
              <input className="form-input" placeholder="xgb_v3_2026_05" />
            </div>
          </div>
          <div className="grid-3" style={{ marginBottom: 16 }}>
            <div className="form-group">
              <label className="form-label">Traffic Split (Control %)</label>
              <input className="form-input" type="number" defaultValue={50} min={10} max={90} />
            </div>
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input className="form-input" type="date" />
            </div>
            <div className="form-group">
              <label className="form-label">Min Sample Size / Variant</label>
              <input className="form-input" type="number" defaultValue={1000} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-primary">Launch Experiment</button>
            <button className="btn btn-secondary" onClick={() => setShowNewForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Experiment header card */}
      <div className="card fade-up">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18 }}>{exp.name}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>
              ID: {exp.id} · {exp.start_date} → {exp.end_date}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ padding: "6px 14px", borderRadius: 20, fontSize: 11, fontWeight: 700, color: statusColors[exp.status], background: statusColors[exp.status] + "18", border: `1px solid ${statusColors[exp.status]}33` }}>
              ● {exp.status}
            </span>
            {exp.significant && (
              <span className="badge badge-green">✓ STATISTICALLY SIGNIFICANT</span>
            )}
          </div>
        </div>

        {/* Progress */}
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Sample Progress (min {exp.min_sample.toLocaleString()} per variant)</span>
            <span style={{ fontSize: 11, color: "var(--accent-amber)", fontWeight: 600 }}>
              {exp.metrics.control.n.toLocaleString()} / {exp.min_sample.toLocaleString()} control · {exp.metrics.treatment.n.toLocaleString()} / {exp.min_sample.toLocaleString()} treatment
            </span>
          </div>
          <div className="progress-bar" style={{ height: 7 }}>
            <div className="progress-fill" style={{ width: `${progress}%`, background: progress >= 100 ? "var(--accent-green)" : "var(--accent-amber)" }} />
          </div>
        </div>

        {/* Traffic split viz */}
        <div style={{ marginTop: 20, display: "flex", gap: 16 }}>
          <div style={{ flex: 1, padding: "14px 16px", background: "rgba(56,201,212,0.06)", borderRadius: "var(--radius-md)", border: "1px solid rgba(56,201,212,0.15)" }}>
            <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>Control ({exp.control_pct}%)</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "var(--accent-cyan)" }}>{exp.control}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>n = {exp.metrics.control.n.toLocaleString()}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", color: "var(--text-muted)", fontSize: 18 }}>⇄</div>
          <div style={{ flex: 1, padding: "14px 16px", background: "rgba(155,124,244,0.06)", borderRadius: "var(--radius-md)", border: "1px solid rgba(155,124,244,0.15)" }}>
            <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>Treatment ({exp.treatment_pct}%)</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "var(--accent-purple)" }}>{exp.treatment}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>n = {exp.metrics.treatment.n.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Metrics comparison */}
      <div className="card fade-up fade-up-1">
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 18 }}>Metric Comparison</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Metric", "Control", "Treatment", "Δ", "Winner"].map((h) => (
                <th key={h} style={{ fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "0 16px 12px 0", letterSpacing: "0.07em", textTransform: "uppercase", borderBottom: "1px solid var(--border-subtle)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(metricLabels).map(([key, meta]) => {
              const c = exp.metrics.control[key];
              const t = exp.metrics.treatment[key];
              const winner = isWinner(key, c, t);
              const delta = t - c;
              const deltaStr = typeof delta === "number" ? (delta > 0 ? "+" : "") + (key === "avg_profit" ? `₹${Math.round(delta).toLocaleString()}` : delta.toFixed(key === "avg_confidence" ? 3 : 1) + (meta.unit || "")) : "—";
              const deltaColor = winner === "treatment" ? "var(--accent-green)" : winner === "control" ? "var(--accent-red)" : "var(--text-muted)";
              return (
                <tr key={key} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                  <td style={{ padding: "14px 16px 14px 0", fontSize: 13, color: "var(--text-primary)" }}>{meta.label}</td>
                  <td style={{ padding: "14px 16px 14px 0", fontSize: 13, fontFamily: "var(--font-body)", color: winner === "control" ? "var(--accent-cyan)" : "var(--text-secondary)", fontWeight: winner === "control" ? 700 : 400 }}>{meta.format(c)}</td>
                  <td style={{ padding: "14px 16px 14px 0", fontSize: 13, fontFamily: "var(--font-body)", color: winner === "treatment" ? "var(--accent-purple)" : "var(--text-secondary)", fontWeight: winner === "treatment" ? 700 : 400 }}>{meta.format(t)}</td>
                  <td style={{ padding: "14px 16px 14px 0", fontSize: 12, color: deltaColor, fontWeight: 600 }}>{deltaStr}</td>
                  <td style={{ padding: "14px 0 14px 0" }}>
                    {winner !== "tie" ? (
                      <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 10, fontWeight: 700, color: winner === "treatment" ? "var(--accent-purple)" : "var(--accent-cyan)", background: winner === "treatment" ? "rgba(155,124,244,0.12)" : "rgba(56,201,212,0.12)" }}>
                        {winner === "treatment" ? "▲ TREATMENT" : "▲ CONTROL"}
                      </span>
                    ) : <span style={{ fontSize: 10, color: "var(--text-muted)" }}>TIE</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Significance + Gates */}
      <div className="grid-2 fade-up fade-up-2">
        <div className="card">
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Statistical Significance Gate</div>
          {[
            { check: "Min sample reached (1,000/variant)", pass: exp.metrics.control.n >= exp.min_sample },
            { check: "p-value < 0.05 on default rate",     pass: exp.p_value < 0.05 },
            { check: "Approval delta < 5pp",               pass: Math.abs(exp.approval_delta) < 5 },
            { check: "No demographic parity gap increase",  pass: true },
          ].map((g, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border-subtle)" }}>
              <span style={{ fontSize: 16, color: g.pass ? "var(--accent-green)" : "var(--accent-red)" }}>{g.pass ? "✓" : "✕"}</span>
              <span style={{ fontSize: 12, color: g.pass ? "var(--text-primary)" : "var(--text-secondary)" }}>{g.check}</span>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8 }}>p-value: <span style={{ color: "var(--accent-green)", fontWeight: 700 }}>{exp.p_value}</span></div>
            {exp.status === "RUNNING" && (
              <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Promote Treatment to Full Rollout
              </button>
            )}
            {exp.status === "COMPLETED" && (
              <div className="badge badge-green" style={{ width: "100%", justifyContent: "center", padding: "8px" }}>
                ✓ Experiment Concluded — Treatment Promoted
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Traffic Routing Logic</div>
          <div style={{ padding: "12px 14px", background: "var(--bg-elevated)", borderRadius: "var(--radius-md)", marginBottom: 12, fontFamily: "var(--font-body)", fontSize: 11, lineHeight: 1.8, color: "var(--text-secondary)" }}>
            <span style={{ color: "var(--accent-amber)" }}>def</span> assign_variant(user_id, exp_id):<br />
            &nbsp;&nbsp;hash = sha256(f"{'{user_id}'}:{'{exp_id}'}")<br />
            &nbsp;&nbsp;bucket = int(hash, 16) % 100<br />
            &nbsp;&nbsp;<span style={{ color: "var(--accent-amber)" }}>if</span> bucket &lt; {exp.control_pct}: <span style={{ color: "var(--accent-cyan)" }}>→ control</span><br />
            &nbsp;&nbsp;<span style={{ color: "var(--accent-amber)" }}>else</span>: <span style={{ color: "var(--accent-purple)" }}>→ treatment</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.7 }}>
            Deterministic hashing ensures the same user always sees the same model variant within an experiment window. Outcome tracked 12 months post-decision for actual default rate measurement.
          </div>
        </div>
      </div>
    </div>
  );
}
