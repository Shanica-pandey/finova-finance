export function TrendLine({ data, color = "#4caf8e", h = 60 }) {
  const safeData = Array.isArray(data) ? data : [];
  const vals = safeData.map((d) => Number(d?.value)).filter((v) => Number.isFinite(v));
  const w = 200;

  if (vals.length === 0) {
    return <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" />;
  }

  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const denomX = Math.max(vals.length - 1, 1);
  const range = max - min || 1;

  const xy = vals.map((v, i) => {
    const x = (i / denomX) * (w - 8) + 4;
    const y = h - ((v - min) / range) * (h - 8) - 4;
    return { x, y };
  });

  const pts = xy.map((p) => `${p.x},${p.y}`).join(" ");
  const area = `M4,${h} ${xy.map((p) => `L${p.x},${p.y}`).join(" ")} L${w - 4},${h} Z`;
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <path d={area} fill={color} opacity="0.1" />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {xy.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill={color} />
      ))}
    </svg>
  );
}

