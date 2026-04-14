import Sidebar from "./Sidebar";

<<<<<<< HEAD
export default function Layout({ children, activePage, setActivePage, onLogout }) {
=======
export default function Layout({ children, activePage, setActivePage }) {
>>>>>>> 44956b705ff2ee409c1fd895acf849ca9452f94a
  const pageTitles = {
    dashboard:   { title: "LoanGuard Overview", subtitle: "Real-time KPIs, model health, and decision metrics" },
    application: { title: "New Loan Application", subtitle: "AI-powered risk scoring with confidence & profit analysis" },
    officer:     { title: "Officer Review Queue", subtitle: "Human-in-the-loop decisions with counterfactual insights" },
    monitoring:  { title: "ML Model Monitoring", subtitle: "Drift detection, fairness audits, and performance tracking" },
    abtesting:   { title: "A/B Experiment Center", subtitle: "Model comparison, traffic splits, and significance testing" },
  };

  const { title, subtitle } = pageTitles[activePage] || {};

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
<<<<<<< HEAD
      <Sidebar activePage={activePage} setActivePage={setActivePage} onLogout={onLogout} />
=======
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
>>>>>>> 44956b705ff2ee409c1fd895acf849ca9452f94a
      <div style={{ marginLeft: 240, flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Topbar inline */}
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
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", background: "var(--bg-card)", borderRadius: 20, border: "1px solid var(--border-subtle)" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent-green)", display: "inline-block" }}></span>
              <span style={{ fontSize: 11, color: "var(--text-secondary)", letterSpacing: "0.05em" }}>ENGINE LIVE</span>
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
