import { Badge } from "../components/common/Badge";
import { ICONS, CATEGORIES } from "../constants/finance";
import { formatDate, fmtD } from "../utils/format";

export function TransactionsPage({
  s,
  role,
  filtered,
  search,
  setSearch,
  filterType,
  setFilterType,
  filterCat,
  setFilterCat,
  sortBy,
  sortDir,
  setSortBy,
  setSortDir,
  onExportCsv,
  onAdd,
  onEdit,
  onDelete,
}) {
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ margin: "0 0 4px", fontSize: "1.5rem", fontWeight: 700, color: "#e8f0fa", letterSpacing: "-0.02em" }}>Transactions</h1>
          <p style={{ margin: 0, color: "#8899aa", fontSize: "0.9rem" }}>{filtered.length} records · Filtered view</p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button
            onClick={onExportCsv}
            style={{ padding: "9px 16px", background: "transparent", border: "1px solid #1e3050", borderRadius: "8px", color: "#aab8cc", fontSize: "0.82rem", cursor: "pointer", fontWeight: 500 }}
          >
            Export CSV ↓
          </button>
          {role === "admin" && (
            <button
              onClick={onAdd}
              style={{ padding: "9px 18px", background: "linear-gradient(135deg,#1a6b4a,#4caf8e)", border: "none", borderRadius: "8px", color: "#fff", fontSize: "0.85rem", cursor: "pointer", fontWeight: 600 }}
            >
              + Add Transaction
            </button>
          )}
        </div>
      </div>

      <div style={{ ...s.card, marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
          <input
            style={{ ...s.inputStyle, flex: "1", minWidth: "200px" }}
            placeholder="🔍 Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select style={s.inputStyle} value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select style={s.inputStyle} value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            style={s.inputStyle}
            value={`${sortBy}-${sortDir}`}
            onChange={(e) => {
              const [b, d] = e.target.value.split("-");
              setSortBy(b);
              setSortDir(d);
            }}
          >
            <option value="date-desc">Date ↓</option>
            <option value="date-asc">Date ↑</option>
            <option value="amount-desc">Amount ↓</option>
            <option value="amount-asc">Amount ↑</option>
            <option value="category-asc">Category A–Z</option>
          </select>
        </div>
      </div>

      <div style={s.card}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem 2rem", color: "#8899aa" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
            <div style={{ fontSize: "1.1rem", fontWeight: 500, marginBottom: "0.5rem", color: "#aab8cc" }}>No transactions found</div>
            <div style={{ fontSize: "0.85rem" }}>Try adjusting your filters or search term</div>
          </div>
        ) : (
          <>
            <div
              style={{
                ...s.tableHead,
                gridTemplateColumns: role === "admin" ? "2fr 2.5fr 1.5fr 1fr 1.2fr 80px" : "2fr 2.5fr 1.5fr 1fr 1.2fr",
                marginBottom: "0",
              }}
            >
              <span>Date</span>
              <span>Description</span>
              <span>Category</span>
              <span>Type</span>
              <span style={{ textAlign: "right" }}>Amount</span>
              {role === "admin" && <span style={{ textAlign: "center" }}>Actions</span>}
            </div>
            {filtered.map((tx) => (
              <div
                key={tx.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: role === "admin" ? "2fr 2.5fr 1.5fr 1fr 1.2fr 80px" : "2fr 2.5fr 1.5fr 1fr 1.2fr",
                  gap: "1rem",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom: "1px solid #141f30",
                  fontSize: "0.85rem",
                }}
              >
                <span style={{ color: "#8899aa" }}>{formatDate(tx.date)}</span>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "1rem" }}>{ICONS[tx.category] || "💳"}</span>
                  <span style={{ color: "#d8e8f8", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{tx.description}</span>
                </div>
                <span style={{ color: "#aab8cc" }}>{tx.category}</span>
                <Badge type={tx.type} />
                <span style={{ textAlign: "right", color: tx.type === "income" ? "#4caf8e" : "#e8f0fa", fontWeight: 600 }}>
                  {tx.type === "income" ? "+" : "-"}
                  {fmtD(tx.amount)}
                </span>
                {role === "admin" && (
                  <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
                    <button
                      onClick={() => onEdit(tx)}
                      style={{ background: "rgba(108,142,191,0.15)", border: "none", borderRadius: "6px", color: "#6c8ebf", padding: "5px 10px", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600 }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(tx.id)}
                      style={{ background: "rgba(212,112,106,0.15)", border: "none", borderRadius: "6px", color: "#d4706a", padding: "5px 10px", cursor: "pointer", fontSize: "0.75rem", fontWeight: 600 }}
                    >
                      Del
                    </button>
                  </div>
                )}
              </div>
            ))}
          </>
        )}
      </div>
    </>
  );
}

