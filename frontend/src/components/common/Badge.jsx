export function Badge({ type }) {
  return (
    <span
      style={{
        background: type === "income" ? "rgba(76,175,142,0.15)" : "rgba(212,112,106,0.15)",
        color: type === "income" ? "#4caf8e" : "#d4706a",
        padding: "3px 10px",
        borderRadius: "20px",
        fontSize: "0.72rem",
        fontWeight: 600,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
      }}
    >
      {type}
    </span>
  );
}

