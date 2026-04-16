import { useState, useMemo } from "react";

const PRESETS = [
  { label: "Home Renovation", amount: 200000, rate: 13.5, tenure: 36 },
  { label: "Personal Loan",   amount: 80000,  rate: 11.0, tenure: 24 },
  { label: "Business Loan",   amount: 100000, rate: 14.5, tenure: 48 },
];

const TENURE_OPTIONS = [6, 12, 18, 24, 36, 48, 60, 72, 84];

function calcEMI(principal, annualRate, months) {
  if (!principal || !annualRate || !months) return 0;
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}

function fmt(n) {
  if (n >= 100000) return "₹" + (n / 100000).toFixed(2) + "L";
  if (n >= 1000)   return "₹" + (n / 1000).toFixed(1) + "K";
  return "₹" + Math.round(n);
}

function fmtFull(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

export default function UserEMISuggester() {
  const [amount, setAmount]   = useState(150000);
  const [rate, setRate]       = useState(12.5);
  const [tenure, setTenure]   = useState(36);
  const [income, setIncome]   = useState(50000);
  const [existingEMI, setExistingEMI] = useState(5000);

  const emi        = useMemo(() => calcEMI(amount, rate, tenure), [amount, rate, tenure]);
  const totalPay   = useMemo(() => emi * tenure, [emi, tenure]);
  const totalInt   = useMemo(() => totalPay - amount, [totalPay, amount]);
  const foir       = useMemo(() => income > 0 ? ((emi + existingEMI) / income) * 100 : 0, [emi, existingEMI, income]);
  const foirStatus = foir <= 40 ? "GOOD" : foir <= 55 ? "MODERATE" : "HIGH";
  const foirColor  = foir <= 40 ? "var(--accent-green)" : foir <= 55 ? "var(--accent-amber)" : "var(--accent-red)";

  // Generate comparison table for all tenure options
  const comparisons = TENURE_OPTIONS.map((t) => {
    const e = calcEMI(amount, rate, t);
    const tp = e * t;
    const ti = tp - amount;
    const f  = income > 0 ? ((e + existingEMI) / income) * 100 : 0;
    return { tenure: t, emi: e, totalPay: tp, totalInt: ti, foir: f };
  });

  const cheapest  = comparisons.reduce((a, b) => a.totalInt < b.totalInt ? a : b);
  const affordable = comparisons.filter((c) => c.foir <= 40).sort((a, b) => a.totalInt - b.totalInt)[0];

  // Amortization (first 6 months preview)
  const amort = useMemo(() => {
    let bal = amount;
    const rows = [];
    const r = rate / 12 / 100;
    for (let m = 1; m <= Math.min(tenure, 12); m++) {
      const intPart = bal * r;
      const prinPart = emi - intPart;
      bal -= prinPart;
      rows.push({ month: m, emi, interest: intPart, principal: prinPart, balance: Math.max(bal, 0) });
    }
    return rows;
  }, [amount, rate, tenure, emi]);

  const applyPreset = (p) => {
    setAmount(p.amount); setRate(p.rate); setTenure(p.tenure);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

      {/* Header */}
      <div style={{
        background: "linear-gradient(120deg, rgba(56,201,212,0.08) 0%, rgba(160,80,255,0.06) 100%)",
        border: "1px solid rgba(56,201,212,0.18)",
        borderRadius: "var(--radius-lg)",
        padding: "22px 28px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>
            ⊹ EMI Suggester
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>
            Calculate, compare & find the best EMI plan based on your income
          </div>
        </div>
        <div style={{
          padding: "8px 18px", borderRadius: 20,
          background: `rgba(56,201,212,0.1)`, border: `1px solid rgba(56,201,212,0.25)`,
          fontSize: 11, color: "var(--accent-cyan)", fontWeight: 600, letterSpacing: "0.06em",
        }}>
          FOIR: {foir.toFixed(1)}% · {foirStatus}
        </div>
      </div>

      {/* Presets */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <span style={{ fontSize: 11, color: "var(--text-muted)", alignSelf: "center", marginRight: 4 }}>Quick fill:</span>
        {PRESETS.map((p) => (
          <button key={p.label} onClick={() => applyPreset(p)}
            style={{
              padding: "6px 14px", borderRadius: 20,
              background: "var(--bg-elevated)", border: "1px solid var(--border-mid)",
              cursor: "pointer", fontSize: 11, color: "var(--text-secondary)",
              fontFamily: "var(--font-display)", fontWeight: 600, transition: "all 0.15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent-cyan)"; e.currentTarget.style.color = "var(--accent-cyan)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-mid)"; e.currentTarget.style.color = "var(--text-secondary)"; }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>

        {/* Left — Calculator */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Sliders card */}
          <div className="card">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 20 }}>
              Loan Parameters
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>

              {/* Loan Amount */}
              <SliderField
                label="Loan Amount"
                value={amount}
                min={10000} max={2000000} step={5000}
                display={fmtFull(amount)}
                onChange={setAmount}
                color="var(--accent-cyan)"
              />

              {/* Interest Rate */}
              <SliderField
                label="Annual Interest Rate"
                value={rate}
                min={6} max={24} step={0.1}
                display={rate.toFixed(1) + "% p.a."}
                onChange={(v) => setRate(parseFloat(v))}
                color="var(--accent-amber)"
              />

              {/* Tenure */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 600 }}>Loan Tenure</span>
                  <span style={{ fontSize: 13, color: "var(--accent-green)", fontWeight: 700 }}>{tenure} months</span>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {TENURE_OPTIONS.map((t) => (
                    <button key={t} onClick={() => setTenure(t)}
                      style={{
                        padding: "5px 12px", borderRadius: 8, fontSize: 11, cursor: "pointer",
                        fontFamily: "var(--font-display)", fontWeight: 600, transition: "all 0.15s",
                        background: tenure === t ? "var(--accent-green)" : "var(--bg-elevated)",
                        border: `1px solid ${tenure === t ? "var(--accent-green)" : "var(--border-mid)"}`,
                        color: tenure === t ? "#080c14" : "var(--text-muted)",
                      }}>
                      {t >= 12 ? (t / 12) + "yr" : t + "mo"}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 18, display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.05em" }}>AFFORDABILITY CHECK</div>
                <SliderField
                  label="Monthly Income"
                  value={income}
                  min={5000} max={500000} step={1000}
                  display={fmtFull(income)}
                  onChange={setIncome}
                  color="var(--accent-purple)"
                />
                <SliderField
                  label="Existing Monthly EMIs"
                  value={existingEMI}
                  min={0} max={100000} step={500}
                  display={fmtFull(existingEMI)}
                  onChange={setExistingEMI}
                  color="var(--accent-red)"
                />
              </div>
            </div>
          </div>

          {/* Amortization preview */}
          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14 }}>
                Amortization Preview
              </div>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>First {amort.length} months</span>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr>
                    {["Month", "EMI", "Principal", "Interest", "Balance"].map((h) => (
                      <th key={h} style={{
                        textAlign: "right", padding: "6px 10px",
                        color: "var(--text-muted)", fontWeight: 600,
                        borderBottom: "1px solid var(--border-subtle)",
                        fontFamily: "var(--font-display)", letterSpacing: "0.04em",
                        fontSize: 10,
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {amort.map((row, i) => (
                    <tr key={row.month}
                      style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.015)" }}>
                      <td style={cellStyle("var(--text-primary)", true)}>{row.month}</td>
                      <td style={cellStyle("var(--accent-cyan)")}>{fmt(row.emi)}</td>
                      <td style={cellStyle("var(--accent-green)")}>{fmt(row.principal)}</td>
                      <td style={cellStyle("var(--accent-red)")}>{fmt(row.interest)}</td>
                      <td style={cellStyle("var(--text-secondary)")}>{fmt(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right — Summary + Comparison */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* EMI Summary */}
          <div className="card" style={{ background: "linear-gradient(135deg, rgba(56,201,212,0.06), rgba(56,201,212,0.02))", border: "1px solid rgba(56,201,212,0.2)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 18 }}>
              Your EMI Estimate
            </div>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: "var(--accent-cyan)", fontFamily: "var(--font-display)", lineHeight: 1 }}>
                {fmtFull(emi)}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>per month for {tenure} months</div>
            </div>
            {[
              ["Loan Principal",   fmtFull(amount),   "var(--text-primary)"],
              ["Total Interest",   fmtFull(totalInt),  "var(--accent-red)"],
              ["Total Payable",    fmtFull(totalPay),  "var(--accent-amber)"],
              ["Interest %",       ((totalInt / amount) * 100).toFixed(1) + "%", "var(--text-secondary)"],
            ].map(([l, v, c]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{l}</span>
                <span style={{ fontSize: 12, color: c, fontWeight: 700 }}>{v}</span>
              </div>
            ))}
          </div>

          {/* FOIR Card */}
          <div className="card">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
              Affordability (FOIR)
            </div>
            <div style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Fixed Obligation to Income Ratio</span>
                <span style={{ fontSize: 13, color: foirColor, fontWeight: 700 }}>{foir.toFixed(1)}%</span>
              </div>
              {/* Progress bar */}
              <div style={{ height: 8, background: "var(--bg-elevated)", borderRadius: 4, overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: Math.min(foir, 100) + "%",
                  background: foirColor, borderRadius: 4,
                  transition: "width 0.3s ease",
                }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <span style={{ fontSize: 9, color: "var(--accent-green)" }}>0% Safe</span>
                <span style={{ fontSize: 9, color: "var(--accent-amber)" }}>40%</span>
                <span style={{ fontSize: 9, color: "var(--accent-red)" }}>55%+ Risky</span>
              </div>
            </div>
            <div style={{
              padding: "10px 12px", borderRadius: "var(--radius-md)",
              background: foir <= 40 ? "rgba(34,200,126,0.08)" : foir <= 55 ? "rgba(245,166,35,0.08)" : "rgba(232,68,94,0.08)",
              border: `1px solid ${foir <= 40 ? "rgba(34,200,126,0.2)" : foir <= 55 ? "rgba(245,166,35,0.2)" : "rgba(232,68,94,0.2)"}`,
              fontSize: 11, color: foirColor, lineHeight: 1.6,
            }}>
              {foir <= 40
                ? "✓ Your FOIR is within the safe zone. Banks typically approve at ≤40%."
                : foir <= 55
                ? "⚠ Moderate risk. Consider a longer tenure to reduce EMI and improve FOIR."
                : "✕ High FOIR. Reduce loan amount or clear existing obligations before applying."}
            </div>
          </div>

          {/* Smart Suggestions */}
          <div className="card">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>
              💡 Smart Suggestions
            </div>
            {cheapest && (
              <SuggestionRow
                icon="⊜"
                color="var(--accent-green)"
                title={`Shortest wise: ${cheapest.tenure}mo`}
                desc={`Save ${fmtFull(totalInt - cheapest.totalInt)} in interest vs current`}
              />
            )}
            {affordable && affordable.tenure !== tenure && (
              <SuggestionRow
                icon="⊹"
                color="var(--accent-cyan)"
                title={`Best FOIR: ${affordable.tenure}mo tenure`}
                desc={`EMI ${fmtFull(affordable.emi)} keeps FOIR at ${affordable.foir.toFixed(1)}%`}
              />
            )}
            {foir > 40 && (
              <SuggestionRow
                icon="⊛"
                color="var(--accent-amber)"
                title="Reduce loan by 20%"
                desc={`₹${fmtFull(amount * 0.8)} loan → EMI ${fmtFull(calcEMI(amount * 0.8, rate, tenure))}, FOIR ${((calcEMI(amount * 0.8, rate, tenure) + existingEMI) / income * 100).toFixed(1)}%`}
              />
            )}
            <SuggestionRow
              icon="◈"
              color="var(--accent-purple)"
              title="Clear 1 existing EMI"
              desc={`If you close ₹${fmtFull(existingEMI / 2)} EMI, FOIR drops to ${(((emi + existingEMI / 2) / income) * 100).toFixed(1)}%`}
            />
          </div>
        </div>
      </div>

      {/* Tenure comparison table */}
      <div className="card">
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginBottom: 16 }}>
          Tenure Comparison Table
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>
                {["Tenure", "Monthly EMI", "Total Interest", "Total Payable", "FOIR", "Verdict"].map((h) => (
                  <th key={h} style={{
                    textAlign: "right", padding: "10px 14px",
                    color: "var(--text-muted)", fontWeight: 600,
                    borderBottom: "1px solid var(--border-subtle)",
                    fontFamily: "var(--font-display)", fontSize: 10, letterSpacing: "0.05em",
                    whiteSpace: "nowrap",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row, i) => {
                const isSelected  = row.tenure === tenure;
                const isCheapest  = row.tenure === cheapest?.tenure;
                const isAffordable = row.tenure === affordable?.tenure;
                const rFoir        = row.foir <= 40 ? "var(--accent-green)" : row.foir <= 55 ? "var(--accent-amber)" : "var(--accent-red)";
                const badge        = isCheapest && isAffordable ? "Best Overall" : isCheapest ? "Min Interest" : isAffordable ? "Best FOIR" : null;
                return (
                  <tr key={row.tenure}
                    onClick={() => setTenure(row.tenure)}
                    style={{
                      cursor: "pointer",
                      background: isSelected ? "rgba(56,201,212,0.06)" : i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)",
                      borderLeft: isSelected ? "2px solid var(--accent-cyan)" : "2px solid transparent",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                    onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)"; }}
                  >
                    <td style={cellStyle("var(--text-primary)", true)}>{row.tenure}mo</td>
                    <td style={cellStyle("var(--accent-cyan)")}>{fmtFull(row.emi)}</td>
                    <td style={cellStyle("var(--accent-red)")}>{fmt(row.totalInt)}</td>
                    <td style={cellStyle("var(--text-secondary)")}>{fmt(row.totalPay)}</td>
                    <td style={cellStyle(rFoir)}>{row.foir.toFixed(1)}%</td>
                    <td style={{ ...cellStyle("var(--text-muted)"), textAlign: "right", padding: "10px 14px" }}>
                      {badge ? (
                        <span style={{
                          fontSize: 10, padding: "2px 8px", borderRadius: 10, fontWeight: 700,
                          background: isCheapest && isAffordable ? "rgba(160,80,255,0.15)" : isCheapest ? "rgba(34,200,126,0.12)" : "rgba(56,201,212,0.12)",
                          color: isCheapest && isAffordable ? "var(--accent-purple)" : isCheapest ? "var(--accent-green)" : "var(--accent-cyan)",
                          border: `1px solid ${isCheapest && isAffordable ? "rgba(160,80,255,0.3)" : isCheapest ? "rgba(34,200,126,0.3)" : "rgba(56,201,212,0.3)"}`,
                        }}>{badge}</span>
                      ) : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 10 }}>
          Click any row to update the calculator above.
        </div>
      </div>
    </div>
  );
}

function cellStyle(color, isFirst = false) {
  return {
    textAlign: "right",
    padding: "10px 14px",
    color,
    fontWeight: isFirst ? 700 : 500,
    fontFamily: "var(--font-body)",
    borderBottom: "1px solid var(--border-subtle)",
    whiteSpace: "nowrap",
  };
}

function SliderField({ label, value, min, max, step, display, onChange, color }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: "var(--text-secondary)", fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 13, color, fontWeight: 700 }}>{display}</span>
      </div>
      <div style={{ position: "relative", height: 6 }}>
        <div style={{
          position: "absolute", left: 0, right: 0, top: "50%", transform: "translateY(-50%)",
          height: 6, background: "var(--bg-elevated)", borderRadius: 3,
        }} />
        <div style={{
          position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)",
          height: 6, width: pct + "%", background: color, borderRadius: 3,
          transition: "width 0.1s",
        }} />
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            position: "absolute", inset: 0, width: "100%", opacity: 0,
            cursor: "pointer", height: "100%",
          }}
        />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ fontSize: 9, color: "var(--text-muted)" }}>{typeof min === "number" && min >= 1000 ? fmt(min) : min}</span>
        <span style={{ fontSize: 9, color: "var(--text-muted)" }}>{typeof max === "number" && max >= 1000 ? fmt(max) : max}</span>
      </div>
    </div>
  );
}

function SuggestionRow({ icon, color, title, desc }) {
  return (
    <div style={{
      display: "flex", gap: 10, padding: "9px 0",
      borderBottom: "1px solid var(--border-subtle)",
    }}>
      <span style={{ fontSize: 15, color, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <div>
        <div style={{ fontSize: 12, color: "var(--text-primary)", fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2, lineHeight: 1.5 }}>{desc}</div>
      </div>
    </div>
  );
}
