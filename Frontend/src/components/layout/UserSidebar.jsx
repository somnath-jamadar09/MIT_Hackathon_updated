const userNavItems = [
  { id: "user-dashboard",  icon: "◈", label: "My Dashboard",    sub: "Overview & Status" },
  { id: "user-apply",      icon: "⊕", label: "Apply for Loan",  sub: "New Application" },
  { id: "user-status",     icon: "⊞", label: "Loan Status",     sub: "Track Progress" },
  { id: "user-repayment",  icon: "⊛", label: "Repayment",       sub: "EMI & Schedule" },
  { id: "user-emi",        icon: "⊹", label: "EMI Suggester",   sub: "Plan & Compare" },
];

export default function UserSidebar({ activePage, setActivePage, onLogout, user }) {
  const initials = user ? user.name.split(" ").map((n) => n[0]).join("") : "SR";
  const displayName = user ? user.name : "Sunita Rao";
  return (
    <aside style={{
      width: 240,
      minHeight: "100vh",
      background: "var(--bg-deep)",
      borderRight: "1px solid var(--border-subtle)",
      display: "flex",
      flexDirection: "column",
      position: "fixed",
      left: 0, top: 0, bottom: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: "28px 24px 20px", borderBottom: "1px solid var(--border-subtle)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, var(--accent-cyan), #1a8a96)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 800, color: "#080c14",
            fontFamily: "var(--font-display)",
            boxShadow: "var(--shadow-glow-cyan)",
          }}>LG</div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>
              LoanGuard
            </div>
            <div style={{ fontSize: 10, color: "var(--accent-cyan)", letterSpacing: "0.08em" }}>BORROWER PORTAL</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", gap: 4 }}>
        {userNavItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button key={item.id} onClick={() => setActivePage(item.id)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "11px 14px", borderRadius: "var(--radius-md)",
                border: "none", cursor: "pointer", width: "100%", textAlign: "left",
                background: isActive ? "var(--bg-elevated)" : "transparent",
                borderLeft: isActive ? "2px solid var(--accent-cyan)" : "2px solid transparent",
                transition: "all 0.18s",
              }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "var(--bg-card)"; }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
            >
              <span style={{ fontSize: 18, color: isActive ? "var(--accent-cyan)" : "var(--text-muted)", lineHeight: 1 }}>
                {item.icon}
              </span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: isActive ? "var(--text-primary)" : "var(--text-secondary)", fontFamily: "var(--font-display)" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 1 }}>{item.sub}</div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* User info + switch */}
      <div style={{ padding: "16px 16px 24px", borderTop: "1px solid var(--border-subtle)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: "linear-gradient(135deg, var(--accent-cyan), #1a8a96)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 700, color: "#080c14", fontFamily: "var(--font-display)",
          }}>{initials}</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)" }}>{displayName}</div>
            <div style={{ fontSize: 10, color: "var(--accent-cyan)" }}>● Borrower</div>
          </div>
        </div>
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
      </div>
    </aside>
  );
}
