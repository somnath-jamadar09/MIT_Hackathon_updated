import UserSidebar from "./UserSidebar";

export default function UserLayout({ children, activePage, setActivePage, onLogout, user }) {
  const pageTitles = {
    "user-dashboard":  { title: "My Dashboard",     subtitle: "Your applications, loan status, and personalised tips" },
    "user-apply":      { title: "Apply for a Loan", subtitle: "Fast, AI-powered application with instant risk feedback" },
    "user-status":     { title: "Loan Status",      subtitle: "Track your application and understand the AI decision" },
    "user-repayment":  { title: "Repayment Centre", subtitle: "EMI schedule, prepayment options, and loan breakdown" },
    "user-emi":        { title: "EMI Suggester",    subtitle: "Plan your EMI, compare tenures, and find the best fit" },
  };

  const { title, subtitle } = pageTitles[activePage] || {};

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <UserSidebar activePage={activePage} setActivePage={setActivePage} onLogout={onLogout} user={user} />
      <div style={{ marginLeft: 240, flex: 1, display: "flex", flexDirection: "column" }}>
        <header style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 32px", borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-void)", position: "sticky", top: 0, zIndex: 50,
        }}>
          <div>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--text-primary)" }}>
              {title}
            </h1>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>{subtitle}</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", background: "rgba(56,201,212,0.08)", borderRadius: 20, border: "1px solid rgba(56,201,212,0.2)" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-cyan)", display: "inline-block" }}></span>
              <span style={{ fontSize: 11, color: "var(--accent-cyan)", letterSpacing: "0.05em" }}>BORROWER PORTAL</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
              {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
            </div>
          </div>
        </header>
        <main style={{ flex: 1, padding: "28px 32px", background: "var(--bg-void)" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
