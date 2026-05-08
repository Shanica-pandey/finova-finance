import { useState } from "react";
import { CATEGORIES } from "../../constants/finance";

export function TxForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial || {
      date: new Date().toISOString().slice(0, 10),
      description: "",
      category: "Food & Dining",
      type: "expense",
      amount: "",
    }
  );
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const inputStyle = {
    width: "100%",
    background: "#0d1525",
    border: "1px solid #1e3050",
    borderRadius: "8px",
    padding: "10px 12px",
    color: "#e8f0fa",
    fontSize: "0.9rem",
    outline: "none",
    boxSizing: "border-box",
  };
  const labelStyle = {
    display: "block",
    color: "#8899aa",
    fontSize: "0.8rem",
    marginBottom: "6px",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div>
        <label style={labelStyle}>Date</label>
        <input type="date" style={inputStyle} value={form.date} onChange={(e) => set("date", e.target.value)} />
      </div>
      <div>
        <label style={labelStyle}>Description</label>
        <input
          style={inputStyle}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Description"
        />
      </div>
      <div>
        <label style={labelStyle}>Category</label>
        <select style={inputStyle} value={form.category} onChange={(e) => set("category", e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div>
          <label style={labelStyle}>Type</label>
          <select style={inputStyle} value={form.type} onChange={(e) => set("type", e.target.value)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div>
          <label style={labelStyle}>Amount ($)</label>
          <input
            type="number"
            style={inputStyle}
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
            placeholder="0.00"
          />
        </div>
      </div>
      <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", marginTop: "0.5rem" }}>
        <button
          onClick={onCancel}
          style={{
            padding: "10px 20px",
            background: "transparent",
            border: "1px solid #1e3050",
            borderRadius: "8px",
            color: "#8899aa",
            cursor: "pointer",
            fontSize: "0.9rem",
          }}
        >
          Cancel
        </button>
        <button
          onClick={() => onSave({ ...form, amount: parseFloat(form.amount) || 0 })}
          style={{
            padding: "10px 24px",
            background: "linear-gradient(135deg,#1a6b4a,#4caf8e)",
            border: "none",
            borderRadius: "8px",
            color: "#fff",
            cursor: "pointer",
            fontSize: "0.9rem",
            fontWeight: 600,
          }}
        >
          Save
        </button>
      </div>
    </div>
  );
}

