import { useApp } from "../../context/AppContext";

const navItems = [
  { id: "dashboard",    icon: "◈", label: "Overview",       sub: "KPIs & Metrics" },
  { id: "application",  icon: "⊕", label: "New Application", sub: "Score & Decide" },
  { id: "officer",      icon: "⊞", label: "Officer Review",  sub: "Human-in-Loop" },
  { id: "monitoring",   icon: "⊛", label: "ML Monitoring",   sub: "Drift & Health" },
  { id: "abtesting",    icon: "⊜", label: "A/B Testing",     sub: "Experiments" },
];

<<<<<<< HEAD
export default function Sidebar({ activePage, setActivePage, onLogout }) {
=======
export default function Sidebar({ activePage, setActivePage }) {
>>>>>>> 44956b705ff2ee409c1fd895acf849ca9452f94a
  const { notifications, currentOfficer } = useApp();
  const urgentCount = notifications.filter((n) => n.urgent).length;

  return (
    <aside style={{
      width: 240,
      minHeight: "100vh",
      background: "var(--bg-deep)",
      borderRight: "1px solid var(--border-subtle)",
      display: "flex",
      flexDirection: "column",
      position: "fixed",
      left: 0,
      top: 0,
      bottom: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: "28px 24px 20px", borderBottom: "1px solid var(--border-subtle)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, var(--accent-amber), #e07b00)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 800, color: "#080c14",
            fontFamily: "var(--font-display)",
            boxShadow: "var(--shadow-glow-amber)",
          }}>LG</div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>
              LoanGuard
            </div>
            <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.08em" }}>AI RISK ENGINE v5</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", gap: 4 }}>
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          const showBadge = item.id === "officer" && urgentCount > 0;
          return (
            <button key={item.id} onClick={() => setActivePage(item.id)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "11px 14px", borderRadius: "var(--radius-md)",
                border: "none", cursor: "pointer", width: "100%", textAlign: "left",
                background: isActive ? "var(--bg-elevated)" : "transparent",
                borderLeft: isActive ? "2px solid var(--accent-amber)" : "2px solid transparent",
                transition: "all 0.18s",
                position: "relative",
              }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "var(--bg-card)"; }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
            >
              <span style={{ fontSize: 18, color: isActive ? "var(--accent-amber)" : "var(--text-muted)", lineHeight: 1 }}>
                {item.icon}
              </span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: isActive ? "var(--text-primary)" : "var(--text-secondary)", fontFamily: "var(--font-display)" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 1 }}>{item.sub}</div>
              </div>
              {showBadge && (
                <span style={{
                  position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                  background: "var(--accent-red)", color: "#fff", borderRadius: "50%",
                  width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700,
                }}>{urgentCount}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Officer Info */}
      <div style={{ padding: "16px 16px 24px", borderTop: "1px solid var(--border-subtle)" }}>
<<<<<<< HEAD
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
=======
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
>>>>>>> 44956b705ff2ee409c1fd895acf849ca9452f94a
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: "linear-gradient(135deg, var(--accent-purple), #6040c0)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 700, color: "#fff", fontFamily: "var(--font-display)",
          }}>{currentOfficer.avatar}</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)" }}>{currentOfficer.name}</div>
            <div style={{ fontSize: 10, color: "var(--accent-green)" }}>● {currentOfficer.role.replace(/_/g," ")}</div>
          </div>
        </div>
<<<<<<< HEAD
        {onLogout && (
          <button onClick={onLogout} style={{
            width: "100%", padding: "8px 12px", borderRadius: "var(--radius-md)",
            background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)",
            cursor: "pointer", fontSize: 11, color: "var(--text-secondary)",
            fontFamily: "var(--font-display)", fontWeight: 600,
            transition: "all 0.18s", display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent-red)"; e.currentTarget.style.color = "var(--accent-red)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-subtle)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
          >
            ⎋ Sign Out
          </button>
        )}
=======
>>>>>>> 44956b705ff2ee409c1fd895acf849ca9452f94a
      </div>
    </aside>
  );
}
