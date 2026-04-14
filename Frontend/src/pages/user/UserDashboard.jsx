import { useState, useEffect } from "react";
import StatCard from "../../components/shared/StatCard";

const userStats = [
  { label: "Active Applications",  value: "2",       sub: "In progress",          accent: "cyan",   trend: null, icon: "📋" },
  { label: "Loan Status",          value: "REVIEW",  sub: "Under officer review", accent: "amber",  trend: null, icon: "◎" },
  { label: "Credit Score",         value: "718",     sub: "Last updated Apr 2026", accent: "green", trend: 12,   icon: "⊛" },
  { label: "Approved Amount",      value: "₹1.5L",   sub: "APP-2838 disbursed",   accent: "green",  trend: null, icon: "₹" },
];

const myApplications = [
  {
    id: "APP-2842",
    purpose: "Home Renovation",
    amount: "₹2,00,000",
    applied: "Today, 11:42 AM",
    status: "HUMAN_REVIEW",
    pd_tier: "AMBER",
    confidence: "MEDIUM",
    expected_rate: "13.5%",
    note: "Under officer review — decision expected within 24 hrs",
  },
  {
    id: "APP-2840",
    purpose: "Business Loan",
    amount: "₹1,00,000",
    applied: "Apr 12, 2026",
    status: "HUMAN_REVIEW",
    pd_tier: "AMBER",
    confidence: "MEDIUM",
    expected_rate: "14.5%",
    note: "Officer requested additional bank statement",
  },
  {
    id: "APP-2838",
    purpose: "Personal Loan",
    amount: "₹80,000",
    applied: "Apr 10, 2026",
    status: "AUTO_APPROVE",
    pd_tier: "GREEN",
    confidence: "HIGH",
    expected_rate: "11.0%",
    note: "Approved & disbursed to your bank account",
  },
];

const statusConfig = {
  AUTO_APPROVE:  { label: "Approved",     color: "var(--accent-green)", bg: "rgba(34,200,126,0.10)", icon: "✓" },
  AUTO_REJECT:   { label: "Not Approved", color: "var(--accent-red)",   bg: "rgba(232,68,94,0.10)",  icon: "✕" },
  HUMAN_REVIEW:  { label: "In Review",    color: "var(--accent-amber)", bg: "rgba(245,166,35,0.10)", icon: "◎" },
};

const timelineSteps = [
  { label: "Application Submitted",   done: true,  active: false, time: "Apr 13 · 11:42 AM" },
  { label: "AI Risk Assessment",       done: true,  active: false, time: "Apr 13 · 11:42 AM" },
  { label: "Officer Review",           done: false, active: true,  time: "Pending · Est. <24h" },
  { label: "Final Decision",           done: false, active: false, time: "—" },
  { label: "Disbursement",             done: false, active: false, time: "—" },
];

const tips = [
  { icon: "📉", tip: "Reducing your existing monthly EMI by ₹2,500 would drop your FOIR below 40%, significantly increasing approval chances." },
  { icon: "📅", tip: "Extending loan tenure from 36 to 48 months reduces your EMI burden and improves your repayment capacity score." },
  { icon: "💳", tip: "Paying off 1 credit card fully can raise your CIBIL score by ~25 points — improving your risk tier to GREEN." },
  { icon: "📄", tip: "Uploading 3 months of UPI transaction history strengthens your cash-flow assessment in the AI model." },
];

export default function UserDashboard() {
  const [selectedApp, setSelectedApp] = useState(myApplications[0].id);
  const [animated, setAnimated] = useState(false);
  useEffect(() => { setTimeout(() => setAnimated(true), 100); }, []);

  const app = myApplications.find((a) => a.id === selectedApp);
  const sc = statusConfig[app?.status] || statusConfig.HUMAN_REVIEW;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Welcome banner */}
      <div style={{
        background: "linear-gradient(120deg, rgba(245,166,35,0.08) 0%, rgba(56,201,212,0.06) 100%)",
        border: "1px solid rgba(245,166,35,0.18)",
        borderRadius: "var(--radius-lg)",
        padding: "22px 28px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>
            Welcome back, Sunita 👋
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>
            You have <span style={{ color: "var(--accent-amber)" }}>2 active applications</span> — one is awaiting officer review.
          </div>
        </div>
        <div style={{
          padding: "8px 18px", borderRadius: 20,
          background: "rgba(34,200,126,0.1)", border: "1px solid rgba(34,200,126,0.25)",
          fontSize: 11, color: "var(--accent-green)", fontWeight: 600, letterSpacing: "0.06em",
        }}>
          CIBIL 718 · GOOD
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid-4">
        {userStats.map((k, i) => (
          <div key={i} className={`fade-up fade-up-${Math.min(i + 1, 4)}`}>
            <StatCard {...k} />
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        {/* Application list + detail */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 16 }}>
              My Loan Applications
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {myApplications.map((a) => {
                const s = statusConfig[a.status];
                const isSelected = a.id === selectedApp;
                return (
                  <button key={a.id} onClick={() => setSelectedApp(a.id)}
                    style={{
                      textAlign: "left", cursor: "pointer", width: "100%",
                      background: isSelected ? "var(--bg-elevated)" : "var(--bg-deep)",
                      border: `1px solid ${isSelected ? "var(--accent-amber)" : "var(--border-subtle)"}`,
                      borderRadius: "var(--radius-md)", padding: "14px 18px",
                      transition: "all 0.18s",
                    }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: "var(--text-primary)" }}>
                          {a.purpose}
                        </div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
                          {a.id} · {a.applied}
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                        <span style={{ fontSize: 13, fontFamily: "var(--font-body)", color: "var(--text-primary)", fontWeight: 600 }}>
                          {a.amount}
                        </span>
                        <span style={{
                          fontSize: 10, padding: "2px 9px", borderRadius: 12,
                          background: s.bg, color: s.color, fontWeight: 600,
                        }}>
                          {s.icon} {s.label}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <div style={{ marginTop: 10, fontSize: 11, color: "var(--text-secondary)", borderTop: "1px solid var(--border-subtle)", paddingTop: 10 }}>
                        {a.note}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Application timeline */}
          {app?.status === "HUMAN_REVIEW" && (
            <div className="card fade-up">
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 18 }}>
                Application Progress — {app.id}
              </div>
              <div style={{ position: "relative" }}>
                {/* Vertical line */}
                <div style={{
                  position: "absolute", left: 11, top: 12, bottom: 12,
                  width: 2, background: "var(--border-subtle)", zIndex: 0,
                }} />
                {timelineSteps.map((step, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 20, position: "relative", zIndex: 1 }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
                      background: step.done ? "var(--accent-green)" : step.active ? "var(--accent-amber)" : "var(--bg-elevated)",
                      border: `2px solid ${step.done ? "var(--accent-green)" : step.active ? "var(--accent-amber)" : "var(--border-mid)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, color: step.done ? "#080c14" : "var(--text-muted)",
                      fontWeight: 700,
                    }}>
                      {step.done ? "✓" : step.active ? "●" : "○"}
                    </div>
                    <div style={{ paddingTop: 2 }}>
                      <div style={{
                        fontSize: 13, fontWeight: 600, fontFamily: "var(--font-display)",
                        color: step.active ? "var(--accent-amber)" : step.done ? "var(--text-primary)" : "var(--text-muted)",
                      }}>
                        {step.label}
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{step.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Loan detail card */}
          {app && (
            <div className="card fade-up">
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
                Application Details
              </div>
              {[
                ["Application ID", app.id, "var(--accent-cyan)"],
                ["Loan Purpose", app.purpose, "var(--text-primary)"],
                ["Requested Amount", app.amount, "var(--accent-amber)"],
                ["Expected Rate", app.expected_rate, "var(--accent-green)"],
                ["Risk Tier", app.pd_tier, app.pd_tier === "GREEN" ? "var(--accent-green)" : app.pd_tier === "RED" ? "var(--accent-red)" : "var(--accent-amber)"],
                ["Confidence", app.confidence, app.confidence === "HIGH" ? "var(--accent-green)" : app.confidence === "LOW" ? "var(--accent-red)" : "var(--accent-amber)"],
                ["Status", statusConfig[app.status].label, sc.color],
              ].map(([l, v, c]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{l}</span>
                  <span style={{ fontSize: 12, color: c, fontWeight: 600, fontFamily: "var(--font-body)" }}>{v}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tips */}
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
              💡 Tips to Improve Approval
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 14 }}>
              Personalised to your profile
            </div>
            {tips.map((t, i) => (
              <div key={i} style={{
                display: "flex", gap: 10, padding: "10px 0",
                borderBottom: i < tips.length - 1 ? "1px solid var(--border-subtle)" : "none",
              }}>
                <span style={{ fontSize: 16, flexShrink: 0 }}>{t.icon}</span>
                <span style={{ fontSize: 11, color: "var(--text-secondary)", lineHeight: 1.6 }}>{t.tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
