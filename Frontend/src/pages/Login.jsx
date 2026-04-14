import { useState, useEffect } from "react";

// ── localStorage user registry ──────────────────────────────────────
const STORAGE_KEY = "loanguard_users";

function getUsers() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
}
function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}
function seedDefaults() {
  if (getUsers().length > 0) return;
  saveUsers([
    { id: "u1", portal: "bank",     email: "priya.sharma@loanguard.in", password: "bank@1234", name: "Priya Sharma", role: "senior_credit_officer", avatar: "PS" },
    { id: "u2", portal: "bank",     email: "rahul.mehta@loanguard.in",  password: "bank@1234", name: "Rahul Mehta",  role: "risk_analyst",          avatar: "RM" },
    { id: "u3", portal: "borrower", email: "sunita.rao@gmail.com",      password: "user@1234", name: "Sunita Rao",   role: "borrower",              avatar: "SR" },
  ]);
}

function makeName(email) {
  return email.split("@")[0]
    .replace(/[._\-+]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim() || "User";
}
function makeInitials(name) {
  return name.split(" ").filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}
function makeId() {
  return "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}

// ── Password strength bar ───────────────────────────────────────────
function StrengthBar({ password }) {
  if (!password) return null;
  const score = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) => r.test(password)).length;
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const colors = ["", "#e8445e", "#f5a623", "#38c9d4", "#22c87e"];
  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= score ? colors[score] : "var(--bg-elevated)", transition: "background 0.3s" }} />
        ))}
      </div>
      <div style={{ fontSize: 10, color: colors[score] }}>{labels[score]}</div>
    </div>
  );
}

// ── Floating background particles ───────────────────────────────────
function FloatingParticles({ color }) {
  const [particles] = useState(() =>
    Array.from({ length: 16 }, (_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      dur: Math.random() * 12 + 8,
      delay: Math.random() * 6,
      opacity: Math.random() * 0.35 + 0.08,
    }))
  );
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {particles.map((p) => (
        <div key={p.id} style={{
          position: "absolute", left: `${p.x}%`, top: `${p.y}%`,
          width: p.size, height: p.size, borderRadius: "50%",
          background: color, opacity: p.opacity,
          animation: `lgFloat ${p.dur}s ${p.delay}s infinite ease-in-out alternate`,
        }} />
      ))}
    </div>
  );
}

function GridLines({ color }) {
  const id = "lg" + color.replace(/[^a-z0-9]/gi, "");
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04, pointerEvents: "none" }} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={id} width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke={color} strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

// ── Main Login component ─────────────────────────────────────────────
export default function Login({ onLogin }) {
  const [portal, setPortal]   = useState(null);      // null | "borrower" | "bank"
  const [mode, setMode]       = useState("signin");  // "signin" | "signup"
  const [form, setForm]       = useState({ name: "", email: "", password: "", confirm: "", role: "credit_officer" });
  const [showPw, setShowPw]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState("");
  const [shake, setShake]     = useState(false);

  useEffect(() => { seedDefaults(); }, []);

  const isBorrower  = portal === "borrower";
  const accentHex   = isBorrower ? "#38c9d4" : "#f5a623";
  const accentRgb   = isBorrower ? "56,201,212" : "245,166,35";
  const accentColor = isBorrower ? "var(--accent-cyan)" : "var(--accent-amber)";

  const upd = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setError(""); setSuccess(""); };

  const triggerError = (msg) => {
    setError(msg);
    setLoading(false);
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  // ── Sign In handler ───────────────────────────────────────────────
  const handleSignIn = () => {
    setError(""); setSuccess("");
    if (!form.email.trim() || !form.password) return triggerError("Please enter your email and password.");
    setLoading(true);
    setTimeout(() => {
      const users = getUsers();
      const match = users.find(
        (u) => u.email.toLowerCase() === form.email.trim().toLowerCase()
            && u.password === form.password
            && u.portal === portal
      );
      if (match) {
        onLogin({ portal, user: match });
        return;
      }
      const wrongPortal = users.find(
        (u) => u.email.toLowerCase() === form.email.trim().toLowerCase() && u.portal !== portal
      );
      if (wrongPortal) {
        triggerError(`This email is registered under the ${wrongPortal.portal === "bank" ? "Bank Officer" : "Borrower"} portal. Please select the correct portal.`);
      } else {
        triggerError("No account found with these credentials. Please sign up first.");
      }
    }, 800);
  };

  // ── Sign Up handler ───────────────────────────────────────────────
  const handleSignUp = () => {
    setError(""); setSuccess("");
    const { name, email, password, confirm } = form;
    if (!email.trim() || !password || !confirm) return triggerError("Please fill in all required fields.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return triggerError("Please enter a valid email address.");
    if (password.length < 6) return triggerError("Password must be at least 6 characters long.");
    if (password !== confirm) return triggerError("Passwords do not match.");
    setLoading(true);
    setTimeout(() => {
      const users = getUsers();
      const emailLower = email.trim().toLowerCase();
      if (users.find((u) => u.email.toLowerCase() === emailLower && u.portal === portal)) {
        return triggerError("An account with this email already exists. Please sign in instead.");
      }
      const displayName = name.trim() || makeName(emailLower);
      const newUser = {
        id:       makeId(),
        portal,
        email:    emailLower,
        password,
        name:     displayName,
        role:     portal === "bank" ? form.role : "borrower",
        avatar:   makeInitials(displayName),
      };
      saveUsers([...users, newUser]);
      setSuccess("Account created! Signing you in...");
      setTimeout(() => onLogin({ portal, user: newUser }), 900);
    }, 800);
  };

  const handleKey = (e) => { if (e.key === "Enter") mode === "signin" ? handleSignIn() : handleSignUp(); };

  const switchMode = (m) => {
    setMode(m);
    setForm({ name: "", email: "", password: "", confirm: "", role: "credit_officer" });
    setError(""); setSuccess("");
  };

  const goBack = () => {
    setPortal(null); setMode("signin");
    setForm({ name: "", email: "", password: "", confirm: "", role: "credit_officer" });
    setError(""); setSuccess("");
  };

  // ══════════════════════════════════════════
  // PORTAL SELECTION SCREEN
  // ══════════════════════════════════════════
  if (!portal) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg-void)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", position: "relative", overflow: "hidden" }}>
        <style>{`
          @keyframes lgFloat { from{transform:translateY(0) scale(1);} to{transform:translateY(-28px) scale(1.2);} }
          @keyframes lgOrb   { 0%,100%{transform:translate(0,0) scale(1);} 33%{transform:translate(38px,-28px) scale(1.08);} 66%{transform:translate(-18px,18px) scale(0.95);} }
          @keyframes lgIn    { from{opacity:0;transform:translateY(26px) scale(0.97);} to{opacity:1;transform:translateY(0) scale(1);} }
          @keyframes lgPulse { 0%,100%{box-shadow:0 0 0 0 rgba(34,200,126,0.4);} 50%{box-shadow:0 0 0 6px rgba(34,200,126,0);} }
          @keyframes lgSpin  { to{transform:rotate(360deg);} }
          @keyframes lgShake { 0%,100%{transform:translateX(0);} 20%,60%{transform:translateX(-7px);} 40%,80%{transform:translateX(7px);} }
        `}</style>

        <div style={{ position: "absolute", top: "14%", left: "7%",  width: 440, height: 440, borderRadius: "50%", background: "radial-gradient(circle,rgba(56,201,212,0.055) 0%,transparent 70%)",  animation: "lgOrb 18s infinite ease-in-out", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "11%", right: "6%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(245,166,35,0.05) 0%,transparent 70%)", animation: "lgOrb 23s 4s infinite ease-in-out", pointerEvents: "none" }} />
        <FloatingParticles color="#38c9d4" />

        {/* Logo */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 46, animation: "lgIn 0.55s ease both" }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: "linear-gradient(135deg,#f5a623,#c27e0d)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800, color: "#080c14", fontFamily: "var(--font-display)", boxShadow: "0 0 60px rgba(245,166,35,0.22),0 8px 32px rgba(0,0,0,0.5)", marginBottom: 14 }}>LG</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>LoanGuard AI</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 5, letterSpacing: "0.12em", textTransform: "uppercase" }}>Risk Prediction Engine v5</div>
          <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 6, padding: "4px 14px", background: "rgba(34,200,126,0.08)", borderRadius: 20, border: "1px solid rgba(34,200,126,0.2)", animation: "lgPulse 2.5s infinite" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent-green)", display: "inline-block" }} />
            <span style={{ fontSize: 10, color: "var(--accent-green)", letterSpacing: "0.1em" }}>ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>

        <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 22, letterSpacing: "0.07em", animation: "lgIn 0.55s 0.1s ease both", opacity: 0, animationFillMode: "forwards" }}>
          SELECT YOUR PORTAL TO CONTINUE
        </div>

        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center", animation: "lgIn 0.55s 0.18s ease both", opacity: 0, animationFillMode: "forwards" }}>
          {[
            { key: "borrower", icon: "👤", title: "Borrower Portal",      desc: "Apply for loans, track your applications, and view repayment schedules.", color: "56,201,212", hex: "#38c9d4", accent: "var(--accent-cyan)" },
            { key: "bank",     icon: "🏦", title: "Bank Officer Portal",   desc: "Review applications, monitor the AI model, and manage loan decisions.",   color: "245,166,35", hex: "#f5a623", accent: "var(--accent-amber)" },
          ].map((p) => (
            <button key={p.key} onClick={() => setPortal(p.key)}
              style={{ width: 272, padding: "30px 26px", borderRadius: "var(--radius-xl)", background: "var(--bg-card)", border: `1px solid rgba(${p.color},0.2)`, cursor: "pointer", textAlign: "left", transition: "all 0.24s ease", position: "relative", overflow: "hidden" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = `rgba(${p.color},0.5)`; e.currentTarget.style.boxShadow = `0 20px 60px rgba(${p.color},0.1)`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)";    e.currentTarget.style.borderColor = `rgba(${p.color},0.2)`; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ position: "absolute", top: 0, right: 0, width: 110, height: 110, borderRadius: "50%", background: `radial-gradient(circle,rgba(${p.color},0.08) 0%,transparent 70%)`, transform: "translate(30%,-30%)" }} />
              <div style={{ width: 42, height: 42, borderRadius: 11, background: `rgba(${p.color},0.12)`, border: `1px solid rgba(${p.color},0.22)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, marginBottom: 16 }}>{p.icon}</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--text-primary)", marginBottom: 7 }}>{p.title}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.75, marginBottom: 18 }}>{p.desc}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: p.accent, fontFamily: "var(--font-display)", fontWeight: 600 }}>Sign In / Register →</div>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 36, fontSize: 11, color: "var(--text-muted)", animation: "lgIn 0.55s 0.35s ease both", opacity: 0, animationFillMode: "forwards" }}>
          Secured · RBI compliant · v5.0
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════
  // AUTH FORM  (Sign In / Sign Up)
  // ══════════════════════════════════════════
  const isSignUp = mode === "signup";

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-void)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px", position: "relative", overflow: "hidden" }}>
      <style>{`
        @keyframes lgFloat { from{transform:translateY(0) scale(1);}  to{transform:translateY(-28px) scale(1.2);} }
        @keyframes lgOrb   { 0%,100%{transform:translate(0,0) scale(1);} 33%{transform:translate(38px,-28px) scale(1.08);} 66%{transform:translate(-18px,18px) scale(0.95);} }
        @keyframes lgIn    { from{opacity:0;transform:translateY(26px) scale(0.97);} to{opacity:1;transform:translateY(0) scale(1);} }
        @keyframes lgSpin  { to{transform:rotate(360deg);} }
        @keyframes lgShake { 0%,100%{transform:translateX(0);} 20%,60%{transform:translateX(-7px);} 40%,80%{transform:translateX(7px);} }
        @keyframes lgPulse { 0%,100%{box-shadow:0 0 0 0 rgba(${accentRgb},0.35);} 50%{box-shadow:0 0 0 6px rgba(${accentRgb},0);} }
        .lg-inp:focus { border-color:${accentHex} !important; box-shadow:0 0 0 3px rgba(${accentRgb},0.12) !important; }
        .lg-sub:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 8px 28px rgba(${accentRgb},0.32) !important; }
      `}</style>

      <div style={{ position: "absolute", top: "17%", left: "5%",  width: 460, height: 460, borderRadius: "50%", background: `radial-gradient(circle,rgba(${accentRgb},0.05) 0%,transparent 70%)`, animation: "lgOrb 20s infinite ease-in-out", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "13%", right: "5%", width: 360, height: 360, borderRadius: "50%", background: `radial-gradient(circle,rgba(${accentRgb},0.04) 0%,transparent 70%)`, animation: "lgOrb 25s 5s infinite ease-in-out", pointerEvents: "none" }} />
      <FloatingParticles color={accentHex} />
      <GridLines color={accentHex} />

      {/* Card */}
      <div style={{ width: "100%", maxWidth: 420, background: "var(--bg-card)", border: `1px solid rgba(${accentRgb},0.2)`, borderRadius: "var(--radius-xl)", padding: "36px 34px", boxShadow: `0 24px 80px rgba(0,0,0,0.6),0 0 60px rgba(${accentRgb},0.06)`, animation: "lgIn 0.48s ease both", position: "relative", overflow: "hidden" }}>

        {/* Top glow line */}
        <div style={{ position: "absolute", top: 0, left: "20%", right: "20%", height: 1, background: `linear-gradient(90deg,transparent,${accentHex},transparent)`, opacity: 0.55 }} />

        {/* Header */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24 }}>
          <div style={{ width: 50, height: 50, borderRadius: 14, background: `rgba(${accentRgb},0.1)`, border: `1px solid rgba(${accentRgb},0.28)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21, marginBottom: 13, boxShadow: `0 0 28px rgba(${accentRgb},0.14)` }}>
            {isBorrower ? "👤" : "🏦"}
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: "var(--text-primary)", marginBottom: 10 }}>
            {isBorrower ? "Borrower Portal" : "Bank Officer Portal"}
          </div>

          {/* Sign In / Sign Up tab switcher */}
          <div style={{ display: "flex", background: "var(--bg-deep)", borderRadius: "var(--radius-md)", padding: 3, gap: 2, border: "1px solid var(--border-subtle)" }}>
            {["signin", "signup"].map((m) => (
              <button key={m} onClick={() => switchMode(m)}
                style={{ padding: "7px 22px", borderRadius: "var(--radius-sm)", border: "none", cursor: "pointer", fontSize: 12, fontFamily: "var(--font-display)", fontWeight: 600, transition: "all 0.18s", background: mode === m ? accentHex : "transparent", color: mode === m ? "#080c14" : "var(--text-muted)" }}>
                {m === "signin" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <div style={{ display: "flex", flexDirection: "column", gap: 13, animation: shake ? "lgShake 0.5s ease" : "none" }}>

          {/* Full name — sign-up only */}
          {isSignUp && (
            <div className="form-group">
              <label className="form-label">Full Name <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>(optional)</span></label>
              <input className="lg-inp" placeholder="Your full name" value={form.name} onChange={(e) => upd("name", e.target.value)} onKeyDown={handleKey}
                style={{ background: "var(--bg-deep)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)", padding: "10px 13px", color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: 13, outline: "none", width: "100%", transition: "border-color 0.18s,box-shadow 0.18s" }} />
            </div>
          )}

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="lg-inp" type="email" placeholder={isBorrower ? "yourname@gmail.com" : "officer@yourbank.in"} value={form.email} onChange={(e) => upd("email", e.target.value)} onKeyDown={handleKey}
              style={{ background: "var(--bg-deep)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)", padding: "10px 13px", color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: 13, outline: "none", width: "100%", transition: "border-color 0.18s,box-shadow 0.18s" }} />
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: "relative" }}>
              <input className="lg-inp" type={showPw ? "text" : "password"} placeholder="••••••••" value={form.password} onChange={(e) => upd("password", e.target.value)} onKeyDown={handleKey}
                style={{ background: "var(--bg-deep)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)", padding: "10px 42px 10px 13px", color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: 13, outline: "none", width: "100%", transition: "border-color 0.18s,box-shadow 0.18s" }} />
              <button onClick={() => setShowPw((s) => !s)} style={{ position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: 13, padding: 2, lineHeight: 1 }}>
                {showPw ? "🙈" : "👁"}
              </button>
            </div>
            {isSignUp && <StrengthBar password={form.password} />}
          </div>

          {/* Confirm password — sign-up only */}
          {isSignUp && (
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="lg-inp" type="password" placeholder="••••••••" value={form.confirm} onChange={(e) => upd("confirm", e.target.value)} onKeyDown={handleKey}
                style={{ background: "var(--bg-deep)", border: `1px solid ${form.confirm && form.confirm !== form.password ? "rgba(232,68,94,0.5)" : "var(--border-subtle)"}`, borderRadius: "var(--radius-sm)", padding: "10px 13px", color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: 13, outline: "none", width: "100%", transition: "border-color 0.18s,box-shadow 0.18s" }} />
              {form.confirm && form.confirm !== form.password && (
                <span style={{ fontSize: 10, color: "var(--accent-red)", marginTop: 2 }}>Passwords don't match</span>
              )}
            </div>
          )}

          {/* Role selector — bank sign-up only */}
          {isSignUp && !isBorrower && (
            <div className="form-group">
              <label className="form-label">Your Role</label>
              <select className="lg-inp" value={form.role} onChange={(e) => upd("role", e.target.value)}
                style={{ background: "var(--bg-deep)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)", padding: "10px 13px", color: "var(--text-primary)", fontFamily: "var(--font-body)", fontSize: 13, outline: "none", width: "100%", cursor: "pointer" }}>
                <option value="credit_officer">Credit Officer</option>
                <option value="senior_credit_officer">Senior Credit Officer</option>
                <option value="risk_analyst">Risk Analyst</option>
                <option value="branch_manager">Branch Manager</option>
              </select>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div style={{ padding: "9px 13px", background: "rgba(232,68,94,0.08)", border: "1px solid rgba(232,68,94,0.25)", borderRadius: "var(--radius-sm)", fontSize: 11, color: "var(--accent-red)", display: "flex", alignItems: "flex-start", gap: 7, lineHeight: 1.6 }}>
              <span style={{ flexShrink: 0, marginTop: 1 }}>⚠</span> {error}
            </div>
          )}

          {/* Success message */}
          {success && (
            <div style={{ padding: "9px 13px", background: "rgba(34,200,126,0.08)", border: "1px solid rgba(34,200,126,0.25)", borderRadius: "var(--radius-sm)", fontSize: 11, color: "var(--accent-green)", display: "flex", alignItems: "center", gap: 7 }}>
              <span>✓</span> {success}
            </div>
          )}

          {/* Submit button */}
          <button className="lg-sub" onClick={isSignUp ? handleSignUp : handleSignIn} disabled={loading}
            style={{ width: "100%", padding: "12px 20px", borderRadius: "var(--radius-md)", background: `linear-gradient(135deg,${accentHex},${isBorrower ? "#1fa8b3" : "#c27e0d"})`, color: "#080c14", fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 700, border: "none", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, transition: "all 0.2s ease", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 2 }}>
            {loading ? (
              <><span style={{ width: 13, height: 13, border: "2px solid rgba(0,0,0,0.2)", borderTopColor: "#080c14", borderRadius: "50%", animation: "lgSpin 0.7s linear infinite", display: "inline-block" }} />
              {isSignUp ? "Creating account..." : "Signing in..."}</>
            ) : (
              isSignUp
                ? `Create ${isBorrower ? "Borrower" : "Officer"} Account`
                : `Sign In to ${isBorrower ? "Borrower" : "Bank"} Portal`
            )}
          </button>
        </div>

        {/* Mode switcher hint */}
        <div style={{ marginTop: 18, textAlign: "center", fontSize: 11, color: "var(--text-muted)" }}>
          {isSignUp ? "Already have an account? " : "New here? "}
          <button onClick={() => switchMode(isSignUp ? "signin" : "signup")}
            style={{ background: "none", border: "none", cursor: "pointer", color: accentColor, fontSize: 11, fontFamily: "var(--font-display)", fontWeight: 600, padding: 0, textDecoration: "underline" }}>
            {isSignUp ? "Sign In" : "Create an account"}
          </button>
        </div>

        {/* Back to portal selection */}
        <button onClick={goBack}
          style={{ marginTop: 12, width: "100%", padding: "9px", borderRadius: "var(--radius-md)", background: "transparent", border: "1px solid var(--border-subtle)", color: "var(--text-muted)", fontFamily: "var(--font-body)", fontSize: 11, cursor: "pointer", transition: "all 0.18s" }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-subtle)"; e.currentTarget.style.color = "var(--text-muted)"; }}>
          ← Back to portal selection
        </button>
      </div>
    </div>
  );
}
