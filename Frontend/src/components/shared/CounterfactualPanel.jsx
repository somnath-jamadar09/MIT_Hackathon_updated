export default function CounterfactualPanel({ counterfactuals }) {
  if (!counterfactuals || counterfactuals.length === 0) return null;

  const feasibilityColors = {
    HIGH:   { color: "var(--accent-green)", bg: "rgba(34,200,126,0.08)" },
    MEDIUM: { color: "var(--accent-amber)", bg: "rgba(245,166,35,0.08)" },
    LOW:    { color: "var(--accent-red)",   bg: "rgba(232,68,94,0.08)" },
  };

  return (
    <div className="card fade-up">
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: "rgba(56,201,212,0.12)", display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 16, color: "var(--accent-cyan)",
        }}>💡</div>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14 }}>
            What Would Change This Decision?
          </div>
          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
            Counterfactual suggestions — actionable paths to approval
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {counterfactuals.map((cf, i) => {
          const fc = feasibilityColors[cf.feasibility] || feasibilityColors.MEDIUM;
          return (
            <div key={i} style={{
              padding: "14px 16px", borderRadius: "var(--radius-md)",
              background: fc.bg, border: `1px solid ${fc.color}22`,
              display: "flex", alignItems: "flex-start", gap: 14,
            }}>
              <div style={{
                minWidth: 28, height: 28, borderRadius: "50%",
                background: fc.color + "20", display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 13, fontWeight: 700,
                color: fc.color, fontFamily: "var(--font-display)",
              }}>{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: "var(--text-primary)", marginBottom: 4, lineHeight: 1.5 }}>
                  {cf.message}
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 10, color: "var(--text-muted)" }}>
                    <span style={{ color: "var(--text-secondary)" }}>{cf.feature}:</span>{" "}
                    <span style={{ color: "var(--accent-red)" }}>₹{cf.current_value?.toLocaleString()}</span>
                    {" → "}
                    <span style={{ color: "var(--accent-green)" }}>₹{cf.required_value?.toLocaleString()}</span>
                  </span>
                  <span style={{ fontSize: 10, color: fc.color, background: fc.bg, padding: "1px 8px", borderRadius: 10 }}>
                    {cf.feasibility} feasibility
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
