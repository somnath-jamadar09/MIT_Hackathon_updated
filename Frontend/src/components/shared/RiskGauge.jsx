export default function RiskGauge({ pd, confidenceScore, confidenceTier, riskTier }) {
  const pdPct = Math.round(pd * 100);

  const tierColors = {
    GREEN:  { bg: "rgba(34,200,126,0.12)", color: "var(--accent-green)", border: "rgba(34,200,126,0.3)" },
    AMBER:  { bg: "rgba(245,166,35,0.12)", color: "var(--accent-amber)", border: "rgba(245,166,35,0.3)" },
    RED:    { bg: "rgba(232,68,94,0.12)",  color: "var(--accent-red)",   border: "rgba(232,68,94,0.3)" },
  };

  const confColors = {
    HIGH:   { color: "var(--accent-green)" },
    MEDIUM: { color: "var(--accent-amber)" },
    LOW:    { color: "var(--accent-red)" },
  };

  const tc = tierColors[riskTier] || tierColors.AMBER;
  const cc = confColors[confidenceTier] || confColors.MEDIUM;

  // SVG arc gauge
  const radius = 70;
  const cx = 90, cy = 90;
  const startAngle = -210;
  const sweepAngle = 240;
  const angle = startAngle + (pdPct / 100) * sweepAngle;

  const toRad = (deg) => (deg * Math.PI) / 180;
  const arcX = (a) => cx + radius * Math.cos(toRad(a));
  const arcY = (a) => cy + radius * Math.sin(toRad(a));

  const describeArc = (start, end) => {
    const largeArc = end - start > 180 ? 1 : 0;
    return `M ${arcX(start)} ${arcY(start)} A ${radius} ${radius} 0 ${largeArc} 1 ${arcX(end)} ${arcY(end)}`;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <svg width="180" height="130" viewBox="0 0 180 130">
        {/* Track */}
        <path d={describeArc(startAngle, startAngle + sweepAngle)}
          fill="none" stroke="var(--bg-elevated)" strokeWidth={10} strokeLinecap="round" />
        {/* Fill */}
        <path d={describeArc(startAngle, angle)}
          fill="none" stroke={tc.color} strokeWidth={10} strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${tc.color}80)` }} />
        {/* Needle dot */}
        <circle cx={arcX(angle)} cy={arcY(angle)} r={6}
          fill={tc.color} stroke="var(--bg-card)" strokeWidth={3} />
        {/* Center text */}
        <text x={cx} y={cy - 4} textAnchor="middle"
          style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, fill: tc.color }}>
          {pdPct}%
        </text>
        <text x={cx} y={cy + 16} textAnchor="middle"
          style={{ fontFamily: "var(--font-body)", fontSize: 10, fill: "var(--text-muted)", letterSpacing: "0.08em" }}>
          PROB. DEFAULT
        </text>
        {/* Labels */}
        <text x={18} y={115} style={{ fontFamily: "var(--font-body)", fontSize: 9, fill: "var(--text-muted)" }}>LOW</text>
        <text x={152} y={115} style={{ fontFamily: "var(--font-body)", fontSize: 9, fill: "var(--text-muted)" }}>HIGH</text>
      </svg>

      {/* Tiers */}
      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ padding: "6px 14px", borderRadius: 20, background: tc.bg, border: `1px solid ${tc.border}`, textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.08em" }}>RISK TIER</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: tc.color, fontFamily: "var(--font-display)" }}>{riskTier}</div>
        </div>
        <div style={{ padding: "6px 14px", borderRadius: 20, background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)", textAlign: "center" }}>
          <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.08em" }}>CONFIDENCE</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: cc.color, fontFamily: "var(--font-display)" }}>
            {Math.round(confidenceScore * 100)}% <span style={{ fontSize: 10 }}>{confidenceTier}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
