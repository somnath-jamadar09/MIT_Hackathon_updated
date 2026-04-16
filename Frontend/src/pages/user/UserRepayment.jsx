import { useState } from "react";

const activeLoans = [
  {
    id: "LOAN-1092",
    app_id: "APP-2838",
    purpose: "Personal Loan",
    principal: 80000,
    rate: 11.0,
    tenure: 24,
    emi: 3709,
    disbursed: "Apr 11, 2026",
    paid_emis: 0,
    remaining_emis: 24,
    outstanding: 80000,
    next_due: "May 11, 2026",
    status: "ACTIVE",
  },
];

const repaymentSchedule = Array.from({ length: 6 }, (_, i) => {
  const principal = Math.round(2709 + i * 22);
  const interest = Math.round(1000 - i * 22);
  return {
    month: i + 1,
    due_date: new Date(2026, 4 + i, 11).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    emi: 3709,
    principal,
    interest,
    balance: Math.round(80000 - principal * (i + 1)),
    status: i === 0 ? "UPCOMING" : "SCHEDULED",
  };
});

function MiniBar({ value, max, color }) {
  return (
    <div style={{ flex: 1, height: 6, background: "var(--bg-elevated)", borderRadius: 3, overflow: "hidden" }}>
      <div style={{ width: `${(value / max) * 100}%`, height: "100%", background: color, borderRadius: 3 }} />
    </div>
  );
}

export default function UserRepayment() {
  const [selectedLoan] = useState(activeLoans[0]);

  const totalPayable = selectedLoan.emi * selectedLoan.tenure;
  const totalInterest = totalPayable - selectedLoan.principal;
  const paidPct = Math.round((selectedLoan.paid_emis / selectedLoan.tenure) * 100);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Active loan summary */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14 }}>
        {[
          { label: "Outstanding Balance",  value: `₹${selectedLoan.outstanding.toLocaleString()}`, color: "var(--accent-amber)" },
          { label: "Monthly EMI",          value: `₹${selectedLoan.emi.toLocaleString()}`,          color: "var(--accent-cyan)" },
          { label: "Next Due Date",        value: selectedLoan.next_due,                            color: "var(--text-primary)" },
          { label: "Remaining EMIs",       value: `${selectedLoan.remaining_emis} of ${selectedLoan.tenure}`, color: "var(--accent-green)" },
        ].map(({ label, value, color }) => (
          <div key={label} className="card fade-up" style={{ padding: "16px 18px" }}>
            <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 20 }}>
        {/* Repayment schedule */}
        <div className="card fade-up">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Repayment Schedule</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>Showing first 6 of {selectedLoan.tenure} instalments</div>
            </div>
            <span className="badge badge-cyan">LOAN-1092</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["#", "Due Date", "EMI", "Principal", "Interest", "Balance", "Status"].map((h) => (
                  <th key={h} style={{ fontSize: 10, color: "var(--text-muted)", textAlign: "left", padding: "0 10px 10px 0", letterSpacing: "0.07em", textTransform: "uppercase", borderBottom: "1px solid var(--border-subtle)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {repaymentSchedule.map((row) => (
                <tr key={row.month} style={{ borderBottom: "1px solid var(--border-subtle)" }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg-elevated)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "11px 10px 11px 0", fontSize: 12, color: "var(--text-muted)" }}>{row.month}</td>
                  <td style={{ padding: "11px 10px 11px 0", fontSize: 12, color: "var(--text-secondary)" }}>{row.due_date}</td>
                  <td style={{ padding: "11px 10px 11px 0", fontSize: 12, fontFamily: "var(--font-body)", color: "var(--text-primary)" }}>₹{row.emi.toLocaleString()}</td>
                  <td style={{ padding: "11px 10px 11px 0", fontSize: 12, fontFamily: "var(--font-body)", color: "var(--accent-green)" }}>₹{row.principal.toLocaleString()}</td>
                  <td style={{ padding: "11px 10px 11px 0", fontSize: 12, fontFamily: "var(--font-body)", color: "var(--accent-amber)" }}>₹{row.interest.toLocaleString()}</td>
                  <td style={{ padding: "11px 10px 11px 0", fontSize: 12, fontFamily: "var(--font-body)", color: "var(--text-secondary)" }}>₹{row.balance.toLocaleString()}</td>
                  <td style={{ padding: "11px 0 11px 0" }}>
                    <span style={{
                      fontSize: 10, padding: "2px 8px", borderRadius: 10, fontWeight: 600,
                      background: row.status === "UPCOMING" ? "rgba(245,166,35,0.12)" : "rgba(255,255,255,0.04)",
                      color: row.status === "UPCOMING" ? "var(--accent-amber)" : "var(--text-muted)",
                    }}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Loan breakdown */}
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Loan Breakdown</div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Repayment Progress</span>
                <span style={{ fontSize: 11, color: "var(--accent-amber)" }}>{paidPct}% complete</span>
              </div>
              <div className="progress-bar" style={{ height: 8 }}>
                <div className="progress-fill" style={{ width: `${paidPct || 2}%`, background: "var(--accent-amber)" }} />
              </div>
            </div>

            {[
              { label: "Principal",         value: `₹${selectedLoan.principal.toLocaleString()}`,       color: "var(--accent-green)" },
              { label: "Total Interest",    value: `₹${totalInterest.toLocaleString()}`,                color: "var(--accent-amber)" },
              { label: "Total Payable",     value: `₹${totalPayable.toLocaleString()}`,                 color: "var(--text-primary)" },
              { label: "Interest Rate",     value: `${selectedLoan.rate}% p.a.`,                       color: "var(--accent-cyan)" },
              { label: "Disbursed On",      value: selectedLoan.disbursed,                             color: "var(--text-secondary)" },
            ].map(({ label, value, color }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border-subtle)" }}>
                <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{label}</span>
                <span style={{ fontSize: 12, color: color, fontWeight: 600, fontFamily: "var(--font-body)" }}>{value}</span>
              </div>
            ))}
          </div>

          {/* Principal vs Interest visual */}
          <div className="card fade-up">
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Principal vs Interest</div>
            {[
              { label: "Principal", value: selectedLoan.principal, total: totalPayable, color: "var(--accent-green)" },
              { label: "Interest",  value: totalInterest,          total: totalPayable, color: "var(--accent-amber)" },
            ].map(({ label, value, total, color }) => (
              <div key={label} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 11, color, fontFamily: "var(--font-display)", fontWeight: 600 }}>{label}</span>
                  <span style={{ fontSize: 11, color: "var(--text-muted)" }}>₹{value.toLocaleString()} · {Math.round((value / total) * 100)}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(value / total) * 100}%`, background: color }} />
                </div>
              </div>
            ))}
          </div>

          {/* Prepayment tip */}
          <div style={{
            padding: "14px 16px", background: "rgba(56,201,212,0.06)",
            border: "1px solid rgba(56,201,212,0.2)", borderRadius: "var(--radius-md)",
          }}>
            <div style={{ fontSize: 12, color: "var(--accent-cyan)", fontWeight: 600, marginBottom: 4 }}>💡 Prepayment Tip</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.7 }}>
              Prepaying ₹10,000 in Month 3 can save you ~₹1,200 in total interest and reduce your tenure by 1 month.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
