export function SummaryCard({ label, value, sub, color, trend }) {
  return (
    <div
      style={{
        background: "#111c2d",
        border: "1px solid #1e3050",
        borderRadius: "14px",
        padding: "1.25rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: color,
          borderRadius: "14px 14px 0 0",
        }}
      />
      <span
        style={{
          color: "#8899aa",
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontWeight: 500,
        }}
      >
        {label}
      </span>
      <span style={{ color: "#e8f0fa", fontSize: "1.7rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
        {value}
      </span>
      {sub && (
        <span
          style={{
            color: trend > 0 ? "#4caf8e" : trend < 0 ? "#d4706a" : "#8899aa",
            fontSize: "0.8rem",
            fontWeight: 500,
          }}
        >
          {sub}
        </span>
      )}
    </div>
  );
}

