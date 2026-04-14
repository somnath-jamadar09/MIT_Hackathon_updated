import { useState } from "react";
import { useApp } from "../../context/AppContext";

export default function Topbar({ title, subtitle }) {
  const { notifications, dismissNotification } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);

  return (
    <header style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "18px 32px", borderBottom: "1px solid var(--border-subtle)",
      background: "var(--bg-void)", position: "sticky", top: 0, zIndex: 50,
    }}>
      <div>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--text-primary)", lineHeight: 1.2 }}>
          {title}
        </h1>
        {subtitle && <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>{subtitle}</p>}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* Live indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "var(--bg-card)", borderRadius: 20, border: "1px solid var(--border-subtle)" }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-green)", display: "inline-block", animation: "pulse-glow 2s infinite" }}></span>
          <span style={{ fontSize: 11, color: "var(--text-secondary)", letterSpacing: "0.05em" }}>LIVE</span>
        </div>

        {/* Notifications */}
        <div style={{ position: "relative" }}>
          <button className="btn btn-ghost" style={{ padding: "8px 12px", position: "relative" }}
            onClick={() => setShowNotifs(!showNotifs)}>
            <span style={{ fontSize: 16 }}>◎</span>
            {notifications.length > 0 && (
              <span style={{
                position: "absolute", top: 4, right: 4, width: 8, height: 8,
                borderRadius: "50%", background: "var(--accent-red)",
                border: "2px solid var(--bg-void)",
              }}></span>
            )}
          </button>

          {showNotifs && (
            <div style={{
              position: "absolute", right: 0, top: "calc(100% + 8px)",
              width: 320, background: "var(--bg-card)", borderRadius: "var(--radius-lg)",
              border: "1px solid var(--border-mid)", boxShadow: "var(--shadow-card)",
              zIndex: 200, padding: 8,
            }}>
              <div style={{ padding: "8px 12px 12px", borderBottom: "1px solid var(--border-subtle)", marginBottom: 8 }}>
                <span style={{ fontSize: 11, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>Alerts</span>
              </div>
              {notifications.map((n) => (
                <div key={n.id} style={{
                  display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px",
                  borderRadius: "var(--radius-sm)", marginBottom: 4,
                  background: n.urgent ? "rgba(232,68,94,0.06)" : "transparent",
                  borderLeft: `3px solid ${n.urgent ? "var(--accent-red)" : "var(--border-subtle)"}`,
                }}>
                  <span style={{ fontSize: 14, marginTop: 1 }}>{n.urgent ? "⚠" : "ℹ"}</span>
                  <div style={{ flex: 1, fontSize: 12, color: "var(--text-secondary)" }}>{n.message}</div>
                  <button onClick={() => dismissNotification(n.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: 14 }}>×</button>
                </div>
              ))}
              {notifications.length === 0 && (
                <div style={{ padding: 16, textAlign: "center", color: "var(--text-muted)", fontSize: 12 }}>All clear ✓</div>
              )}
            </div>
          )}
        </div>

        {/* Date */}
        <div style={{ fontSize: 11, color: "var(--text-muted)", fontFamily: "var(--font-body)" }}>
          {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
        </div>
      </div>
    </header>
  );
}
