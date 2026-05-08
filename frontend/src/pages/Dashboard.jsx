import { DonutChart } from "../components/charts/DonutChart";
import { GroupedBar } from "../components/charts/GroupedBar";
import { TrendLine } from "../components/charts/TrendLine";
import { SummaryCard } from "../components/common/SummaryCard";
import { COLORS, ICONS } from "../constants/finance";
import { fmt, fmtD } from "../utils/format";

export function DashboardPage({ s, balance, income, expenses, expChange, monthlyTrend, ytdChangePct, balanceDeltaVsPrev, prevMonthLabel, currMonthLabel, balanceTrendRangeLabel, balanceTrend, spendByCat, donutSegments, txs, setTab }) {
  return (
    <>
      <div style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            margin: "0 0 4px",
            fontSize: "1.5rem",
            fontWeight: 700,
            color: "#e8f0fa",
            letterSpacing: "-0.02em",
          }}
        >
          Financial Overview
        </h1>
        <p style={{ margin: 0, color: "#8899aa", fontSize: "0.9rem" }}>{currMonthLabel || "This month"} · All figures in USD</p>
      </div>

      <div style={s.grid4}>
        <SummaryCard
          label="Total Balance"
          value={fmt(balance)}
          sub={`${balanceDeltaVsPrev >= 0 ? "+" : ""}${fmt(balanceDeltaVsPrev)} vs last month`}
          color="#4caf8e"
          trend={1}
        />
        <SummaryCard label="Total Income" value={fmt(income)} sub="Salary + Freelance + Dividends" color="#6c8ebf" trend={0} />
        <SummaryCard
          label="Total Expenses"
          value={fmt(expenses)}
          sub={`${expChange > 0 ? "+" : ""}${expChange.toFixed(1)}% vs ${prevMonthLabel || "last month"}`}
          color="#d4706a"
          trend={expChange}
        />
        <SummaryCard
          label="Savings Rate"
          value={`${((balance / income) * 100).toFixed(0)}%`}
          sub="Of total income saved"
          color="#e8a838"
          trend={1}
        />
      </div>

      <div style={s.grid2}>
        <div style={s.card}>
          <p style={s.cardTitle}>Balance Trend{balanceTrendRangeLabel ? ` · ${balanceTrendRangeLabel}` : ""}</p>
          <div style={{ marginBottom: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
              <span style={{ color: "#e8f0fa", fontSize: "1.3rem", fontWeight: 700 }}>{fmt(balance)}</span>
              <span style={{ color: ytdChangePct < 0 ? "#d4706a" : "#4caf8e", fontSize: "0.82rem", fontWeight: 500 }}>
                {ytdChangePct < 0 ? "↓" : "↑"} {Math.abs(ytdChangePct).toFixed(1)}% YTD
              </span>
            </div>
          </div>
          <TrendLine data={balanceTrend} color="#4caf8e" h={80} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
            {monthlyTrend.map((d) => (
              <span key={d.month} style={{ color: "#8899aa", fontSize: "0.72rem" }}>
                {d.month}
              </span>
            ))}
          </div>
        </div>

        <div style={s.card}>
          <p style={s.cardTitle}>Income vs Expenses</p>
          <div style={{ display: "flex", gap: "16px", marginBottom: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#4caf8e", display: "inline-block" }}></span>
              <span style={{ color: "#8899aa", fontSize: "0.8rem" }}>Income</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "2px", background: "#d4706a", display: "inline-block" }}></span>
              <span style={{ color: "#8899aa", fontSize: "0.8rem" }}>Expenses</span>
            </div>
          </div>
          <GroupedBar data={monthlyTrend} />
        </div>
      </div>

      <div style={s.grid2}>
        <div style={s.card}>
          <p style={s.cardTitle}>Spending by Category</p>
          <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
            <DonutChart segments={donutSegments} size={130} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
              {spendByCat.map(([cat, val]) => (
                <div key={cat} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: COLORS[cat] || "#666", display: "inline-block" }}></span>
                    <span style={{ color: "#aab8cc", fontSize: "0.8rem" }}>{cat}</span>
                  </div>
                  <span style={{ color: "#e8f0fa", fontSize: "0.8rem", fontWeight: 600 }}>{fmt(val)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={s.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <p style={{ ...s.cardTitle, margin: 0 }}>Recent Transactions</p>
            <button
              onClick={() => setTab("transactions")}
              style={{ background: "none", border: "none", color: "#4caf8e", fontSize: "0.8rem", cursor: "pointer", fontWeight: 500 }}
            >
              View all →
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {txs.slice(0, 6).map((tx, i) => (
              <div
                key={tx.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 0",
                  borderBottom: i < 5 ? "1px solid #1a2840" : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "1.1rem", width: "28px", textAlign: "center" }}>{ICONS[tx.category] || "💳"}</span>
                  <div>
                    <div style={{ color: "#d8e8f8", fontSize: "0.85rem", fontWeight: 500 }}>{tx.description}</div>
                    <div style={{ color: "#8899aa", fontSize: "0.72rem" }}>{tx.category}</div>
                  </div>
                </div>
                <span style={{ color: tx.type === "income" ? "#4caf8e" : "#e8f0fa", fontWeight: 600, fontSize: "0.9rem" }}>
                  {tx.type === "income" ? "+" : "-"}
                  {fmtD(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

