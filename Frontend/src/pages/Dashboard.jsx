import StatCard from "../components/shared/StatCard";
import { useState, useEffect } from "react";

const kpis = [
  { label: "Total Applications",    value: "1,284",  sub: "This month",        accent: "cyan",   trend: 8.2,  icon: "📋" },
  { label: "Auto-Approved",         value: "62.4%",  sub: "GREEN tier PD <0.20", accent: "green", trend: 3.1,  icon: "✓" },
  { label: "Human Review Queue",    value: "47",     sub: "3 urgent >12h",     accent: "amber",  trend: -5,   icon: "◎" },
  { label: "Auto-Rejected",         value: "18.9%",  sub: "RED tier / profit<0", accent: "red",  trend: -2.1, icon: "✕" },
  { label: "Avg. Confidence Score", value: "0.814",  sub: "HIGH tier avg",     accent: "purple", trend: 1.4,  icon: "⊛" },
  { label: "Avg. Expected Profit",  value: "₹18.4K", sub: "Per approved loan",  accent: "amber",  trend: 6.3,  icon: "₹" },
  { label: "Model AUROC",           value: "0.891",  sub: "XGBoost v2.1",      accent: "cyan",   trend: 0.8,  icon: "⊞" },
  { label: "Fairness Gap",          value: "3.2%",   sub: "vs 10% SRS threshold", accent: "green", trend: -0.5, icon: "⚖" },
];

const recentDecisions = [
  { id: "APP-2841", name: "Rohit Mehta",    amount: "₹2,50,000", pd: "12%", tier: "GREEN", decision: "AUTO_APPROVE", confidence: "HIGH",   profit: "₹21,400", ts: "2m ago" },
  { id: "APP-2840", name: "Sunita Rao",     amount: "₹1,00,000", pd: "41%", tier: "AMBER", decision: "HUMAN_REVIEW", confidence: "MEDIUM", profit: "₹6,200",  ts: "8m ago" },
  { id: "APP-2839", name: "Ajay Verma",     amount: "₹3,50,000", pd: "67%", tier: "RED",   decision: "AUTO_REJECT",  confidence: "HIGH",   profit: "₹-4,100", ts: "15m ago" },
  { id: "APP-2838", name: "Priya Singh",    amount: "₹80,000",   pd: "19%", tier: "GREEN", decision: "AUTO_APPROVE", confidence: "HIGH",   profit: "₹8,900",  ts: "22m ago" },
  { id: "APP-2837", name: "Karthik Nair",   amount: "₹1,80,000", pd: "33%", tier: "AMBER", decision: "HUMAN_REVIEW", confidence: "LOW",    profit: "₹11,200", ts: "31m ago" },
  { id: "APP-2836", name: "Deepa Krishnan", amount: "₹5,00,000", pd: "08%", tier: "GREEN", decision: "AUTO_APPROVE", confidence: "HIGH",   profit: "₹54,000", ts: "45m ago" },
];

const riskDistribution = [
  { tier: "GREEN", pct: 62, count: 796, color: "var(--accent-green)" },
  { tier: "AMBER", pct: 19, count: 244, color: "var(--accent-amber)" },
  { tier: "RED",   pct: 19, count: 244, color: "var(--accent-red)"   },
];

const trendData = [42,55,48,62,58,71,65,73,68,79,74,82,77,84];

function MiniTrendChart({ data, color = "var(--accent-amber)" }) {
  const max = Math.max(...data), min = Math.min(...data);
  const w = 140, h = 40, pad = 4;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={w} height={h}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`${pad},${h} ${pts} ${w - pad},${h}`} fill={color} fillOpacity={0.08} stroke="none" />
    </svg>
  );
}

export default function Dashboard() {
  const [animatedKpis, setAnimatedKpis] = useState(false);
  useEffect(() => { setTimeout(() => setAnimatedKpis(true), 100); }, []);

  const decisionColors = {
    AUTO_APPROVE: { color: "var(--accent-green)", bg: "rgba(34,200,126,0.10)" },
    AUTO_REJECT:  { color: "var(--accent-red)",   bg: "rgba(232,68,94,0.10)" },
    HUMAN_REVIEW: { color: "var(--accent-amber)",  bg: "rgba(245,166,35,0.10)" },
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* KPI Grid */}
      <div className="grid-4" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        {kpis.map((k, i) => (
          <div key={i} className={`fade-up fade-up-${Math.min(i + 1, 4)}`}>
            <StatCard {...k} />
          </div>
        ))}
      </div>

      {/* Main row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        {/* Recent decisions table */}
        <div className="card fade-up">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Recent Decisions</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>Live feed — last 24 hours</div>
            </div>
            <span className="badge badge-cyan">● Live</span>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Application", "Applicant", "Amount", "PD / Tier", "Decision", "Confidence", "Exp. Profit", "Time"].map(h => (
                  <th key={h} style={{ fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "0 10px 10px 0", letterSpacing: "0.07em", textTransform: "uppercase", borderBottom: "1px solid var(--border-subtle)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentDecisions.map((r, i) => {
                const dc = decisionColors[r.decision];
                const tierColors = { GREEN: "var(--accent-green)", AMBER: "var(--accent-amber)", RED: "var(--accent-red)" };
                return (
                  <tr key={i} style={{ borderBottom: "1px solid var(--border-subtle)" }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg-card)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "11px 10px 11px 0", fontSize: 12, fontFamily: "var(--font-body)", color: "var(--accent-cyan)" }}>{r.id}</td>
                    <td style={{ padding: "11px 10px 11px 0", fontSize: 12, color: "var(--text-primary)" }}>{r.name}</td>
                    <td style={{ padding: "11px 10px 11px 0", fontSize: 12, fontFamily: "var(--font-body)" }}>{r.amount}</td>
                    <td style={{ padding: "11px 10px 11px 0" }}>
                      <span style={{ fontSize: 12, color: tierColors[r.tier], fontFamily: "var(--font-body)" }}>{r.pd}</span>
                      <span style={{ marginLeft: 4, fontSize: 10, color: "var(--text-muted)" }}>{r.tier}</span>
                    </td>
                    <td style={{ padding: "11px 10px 11px 0" }}>
                      <span style={{ fontSize: 10, padding: "3px 9px", borderRadius: 12, background: dc.bg, color: dc.color, fontWeight: 600 }}>
                        {r.decision.replace("_", " ")}
                      </span>
                    </td>
                    <td style={{ padding: "11px 10px 11px 0" }}>
                      <span style={{ fontSize: 11, color: r.confidence === "HIGH" ? "var(--accent-green)" : r.confidence === "LOW" ? "var(--accent-red)" : "var(--accent-amber)" }}>
                        {r.confidence}
                      </span>
                    </td>
                    <td style={{ padding: "11px 10px 11px 0", fontSize: 12, color: r.profit.startsWith("₹-") ? "var(--accent-red)" : "var(--accent-green)", fontFamily: "var(--font-body)" }}>
                      {r.profit}
                    </td>
                    <td style={{ padding: "11px 0 11px 0", fontSize: 11, color: "var(--text-muted)" }}>{r.ts}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Risk distribution */}
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Risk Distribution</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 16 }}>Current month, 1,284 apps</div>
            {riskDistribution.map((r) => (
              <div key={r.tier} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 11, color: r.color, fontFamily: "var(--font-display)", fontWeight: 600 }}>{r.tier}</span>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{r.count} · {r.pct}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${r.pct}%`, background: r.color }} />
                </div>
              </div>
            ))}
          </div>

          {/* Trend */}
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 2 }}>Approval Rate Trend</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 12 }}>Last 14 days</div>
            <MiniTrendChart data={trendData} color="var(--accent-amber)" />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <span style={{ fontSize: 10, color: "var(--text-muted)" }}>14d ago</span>
              <span style={{ fontSize: 12, color: "var(--accent-amber)", fontFamily: "var(--font-display)", fontWeight: 700 }}>84% today</span>
              <span style={{ fontSize: 10, color: "var(--text-muted)" }}>now</span>
            </div>
          </div>

          {/* System health */}
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>System Health</div>
            {[
              { name: "ML Model (XGBoost v2.1)", status: "HEALTHY",   color: "var(--accent-green)" },
              { name: "Confidence Calculator",    status: "HEALTHY",   color: "var(--accent-green)" },
              { name: "Profit Engine",            status: "HEALTHY",   color: "var(--accent-green)" },
              { name: "Fallback Scorer",          status: "STANDBY",   color: "var(--accent-amber)" },
              { name: "SHAP Cache (Redis)",       status: "HEALTHY",   color: "var(--accent-green)" },
              { name: "Bias Monitor",             status: "AUDIT DUE", color: "var(--accent-red)" },
            ].map((s) => (
              <div key={s.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{s.name}</span>
                <span style={{ fontSize: 10, color: s.color, fontWeight: 600 }}>● {s.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
