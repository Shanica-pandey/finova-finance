import { COLORS, ICONS } from "../constants/finance";
import { fmt, fmtD } from "../utils/format";

export function InsightsPage({ s, topCat, expenses, prevExp, currExp, prevMonthLabel, currMonthLabel, expChange, balance, income, spendByCat, txs }) {
  return (
    <>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ margin: "0 0 4px", fontSize: "1.5rem", fontWeight: 700, color: "#e8f0fa", letterSpacing: "-0.02em" }}>Insights</h1>
        <p style={{ margin: 0, color: "#8899aa", fontSize: "0.9rem" }}>Smart observations about your finances</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
        {topCat && (
          <div style={{ ...s.card, borderLeft: "3px solid #e8a838" }}>
            <p style={s.cardTitle}>Highest Spending</p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
              <span style={{ fontSize: "2rem" }}>{ICONS[topCat[0]]}</span>
              <div>
                <div style={{ color: "#e8f0fa", fontWeight: 700, fontSize: "1.1rem" }}>{topCat[0]}</div>
                <div style={{ color: "#e8a838", fontWeight: 700, fontSize: "1.4rem" }}>{fmtD(topCat[1])}</div>
              </div>
            </div>
            <p style={{ color: "#8899aa", fontSize: "0.82rem", margin: 0 }}>
              This is your biggest expense category — {((topCat[1] / expenses) * 100).toFixed(0)}% of total spending.
            </p>
          </div>
        )}

        <div style={{ ...s.card, borderLeft: "3px solid #6c8ebf" }}>
          <p style={s.cardTitle}>Month over Month</p>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" }}>
            <div>
              <div style={{ color: "#8899aa", fontSize: "0.75rem", marginBottom: "4px" }}>{prevMonthLabel || "Previous month"}</div>
              <div style={{ color: "#d8e8f8", fontWeight: 700, fontSize: "1.2rem" }}>{fmtD(prevExp)}</div>
            </div>
            <div style={{ alignSelf: "center", color: "#8899aa", fontSize: "1.2rem" }}>→</div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "#8899aa", fontSize: "0.75rem", marginBottom: "4px" }}>{currMonthLabel || "Current month"}</div>
              <div style={{ color: "#d8e8f8", fontWeight: 700, fontSize: "1.2rem" }}>{fmtD(currExp)}</div>
            </div>
          </div>
          <div style={{ background: "rgba(212,112,106,0.1)", borderRadius: "8px", padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ color: "#8899aa", fontSize: "0.82rem" }}>Change</span>
            <span style={{ color: expChange > 0 ? "#d4706a" : "#4caf8e", fontWeight: 700, fontSize: "0.95rem" }}>
              {expChange > 0 ? "↑" : "↓"} {Math.abs(expChange).toFixed(1)}%
            </span>
          </div>
        </div>

        <div style={{ ...s.card, borderLeft: "3px solid #4caf8e" }}>
          <p style={s.cardTitle}>Savings Rate</p>
          <div style={{ marginBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <span style={{ color: "#8899aa", fontSize: "0.82rem" }}>Current rate</span>
              <span style={{ color: "#4caf8e", fontWeight: 700 }}>{((balance / income) * 100).toFixed(1)}%</span>
            </div>
            <div style={{ height: "8px", background: "#1e3050", borderRadius: "4px", overflow: "hidden" }}>
              <div
                style={{
                  height: "100%",
                  width: `${Math.min((balance / income) * 100, 100)}%`,
                  background: "linear-gradient(90deg,#1a6b4a,#4caf8e)",
                  borderRadius: "4px",
                  transition: "width 0.8s ease",
                }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "6px" }}>
              <span style={{ color: "#8899aa", fontSize: "0.72rem" }}>0%</span>
              <span style={{ color: "#8899aa", fontSize: "0.72rem" }}>Goal: 20%</span>
            </div>
          </div>
          <p style={{ color: "#8899aa", fontSize: "0.82rem", margin: 0 }}>
            {(balance / income) * 100 >= 20 ? "🎉 You've exceeded your 20% savings goal!" : `Save ${fmt(income * 0.2 - balance)} more to hit your 20% goal.`}
          </p>
        </div>
      </div>

      <div style={s.card}>
        <p style={s.cardTitle}>Spending Distribution</p>
        {spendByCat.map(([cat, val]) => (
          <div key={cat} style={{ marginBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "1rem" }}>{ICONS[cat]}</span>
                <span style={{ color: "#d8e8f8", fontSize: "0.85rem", fontWeight: 500 }}>{cat}</span>
              </div>
              <span style={{ color: "#aab8cc", fontSize: "0.85rem", fontWeight: 600 }}>{fmtD(val)}</span>
            </div>
            <div style={{ height: "6px", background: "#1e3050", borderRadius: "3px", overflow: "hidden" }}>
              <div
                style={{
                  height: "100%",
                  width: `${(val / spendByCat[0][1]) * 100}%`,
                  background: COLORS[cat] || "#666",
                  borderRadius: "3px",
                  transition: "width 0.6s ease",
                  opacity: 0.8,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div style={{ ...s.card, marginTop: "1.5rem" }}>
        <p style={s.cardTitle}>Key Observations</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            {
              icon: "💡",
              text: `Your top 2 expense categories (${spendByCat[0]?.[0]} & ${spendByCat[1]?.[0]}) account for ${(spendByCat
                .slice(0, 2)
                .reduce((a, [, v]) => a + v, 0) /
                expenses) *
                100 | 0}% of spending.`,
              color: "#e8a838",
            },
            {
              icon: "📉",
              text:
                expChange < 0
                  ? `Great job! Expenses dropped ${Math.abs(expChange).toFixed(1)}% compared to ${prevMonthLabel || "last month"}.`
                  : `Watch out — expenses rose ${expChange.toFixed(1)}% vs ${prevMonthLabel || "last month"}. Review discretionary spending.`,
              color: expChange < 0 ? "#4caf8e" : "#d4706a",
            },
            {
              icon: "💼",
              text: `Freelance income contributed ${fmt(
                txs.filter((t) => t.category === "Freelance" && t.type === "income").reduce((a, t) => a + t.amount, 0)
              )} — a healthy secondary income stream.`,
              color: "#6c8ebf",
            },
          ].map((o, i) => (
            <div key={i} style={{ display: "flex", gap: "12px", padding: "12px", background: "#0d1525", borderRadius: "10px", border: `1px solid ${o.color}22` }}>
              <span style={{ fontSize: "1.2rem", flexShrink: 0 }}>{o.icon}</span>
              <span style={{ color: "#aab8cc", fontSize: "0.85rem", lineHeight: 1.5 }}>{o.text}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

