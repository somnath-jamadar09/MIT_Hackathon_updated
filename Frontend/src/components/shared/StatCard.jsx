export default function StatCard({ label, value, sub, accent, trend, icon }) {
  const accentColor = {
    green:  "var(--accent-green)",
    amber:  "var(--accent-amber)",
    red:    "var(--accent-red)",
    cyan:   "var(--accent-cyan)",
    purple: "var(--accent-purple)",
  }[accent] || "var(--accent-amber)";

  return (
    <div className="card fade-up" style={{ position: "relative", overflow: "hidden" }}>
      {/* Glow accent stripe */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: accentColor, borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
        opacity: 0.8,
      }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <span style={{ fontSize: 11, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {label}
        </span>
        {icon && <span style={{ fontSize: 18, opacity: 0.5 }}>{icon}</span>}
      </div>

      <div className="stat-number" style={{ color: accentColor, marginBottom: 6 }}>{value}</div>

      {sub && (
        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
          {trend && (
            <span style={{ color: trend > 0 ? "var(--accent-green)" : "var(--accent-red)", marginRight: 4 }}>
              {trend > 0 ? "▲" : "▼"} {Math.abs(trend)}%
            </span>
          )}
          {sub}
        </div>
      )}
    </div>
  );
}
