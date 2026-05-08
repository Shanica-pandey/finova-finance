export function DonutChart({ segments, size = 120 }) {
  const total = segments.reduce((a, s) => a + s.value, 0);
  let offset = 0;
  const r = 40,
    cx = 60,
    cy = 60,
    circ = 2 * Math.PI * r;
  const slices = segments.map((s) => {
    const pct = s.value / total;
    const dash = pct * circ;
    const gap = circ - dash;
    const slice = { ...s, dashArray: `${dash} ${gap}`, offset, pct };
    offset += pct * circ;
    return slice;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e2a3a" strokeWidth="18" />
      {slices.map((s, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={s.color}
          strokeWidth="18"
          strokeDasharray={s.dashArray}
          strokeDashoffset={-s.offset}
          style={{
            transform: "rotate(-90deg)",
            transformOrigin: "50% 50%",
            transition: "stroke-dasharray 0.6s ease",
          }}
        />
      ))}
      <circle cx={cx} cy={cy} r={26} fill="#111c2d" />
    </svg>
  );
}

