export function GroupedBar({ data }) {
  const safeData = Array.isArray(data) ? data : [];
  const max = Math.max(1, ...safeData.flatMap((d) => [Number(d.income) || 0, Number(d.expenses) || 0]));
  const h = 120,
    bw = 18,
    gap = 8,
    groupW = bw * 2 + gap + 16,
    w = safeData.length * groupW,
    minW = 320,
    viewW = Math.max(w, minW);
  const xOffset = w < viewW ? (viewW - w) / 2 : 0;
  return (
    <svg width="100%" height={h + 30} viewBox={`0 0 ${viewW} ${h + 30}`} preserveAspectRatio="xMidYMid meet">
      {safeData.map((d, i) => {
        const x = xOffset + i * groupW + 8;
        const ih = ((Number(d.income) || 0) / max) * h;
        const eh = ((Number(d.expenses) || 0) / max) * h;
        return (
          <g key={i}>
            <rect x={x} y={h - ih} width={bw} height={ih} fill="#4caf8e" rx="2" />
            <rect x={x + bw + gap} y={h - eh} width={bw} height={eh} fill="#d4706a" rx="2" />
            <text
              x={x + bw + gap / 2}
              y={h + 20}
              textAnchor="middle"
              fontSize="11"
              fill="#8899aa"
            >
              {d.month}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

