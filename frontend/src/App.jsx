import { useEffect, useMemo, useState } from "react";
import { Modal } from "./components/common/Modal";
import { TxForm } from "./components/transactions/TxForm";
import { DashboardPage } from "./pages/Dashboard";
import { InsightsPage } from "./pages/Insights";
import { TransactionsPage } from "./pages/Transactions";
import { COLORS } from "./constants/finance";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { createTransaction, deleteTransaction, fetchTransactions, updateTransaction } from "./api/transactions";
import { exportTransactionsCsv } from "./utils/exportCsv";
import { appStyles as s } from "./styles/appStyles";

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [txs, setTxs] = useLocalStorage("fd_txs", []);
  const [role, setRole] = useLocalStorage("fd_role", "viewer");
  const [dark] = useState(true);
  const [tab, setTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [modalOpen, setModalOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [nextId, setNextId] = useState(100);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const data = await fetchTransactions();
      if (!cancelled) setTxs(data);
    })();

    return () => {
      cancelled = true;
    };
  }, [setTxs]);

  const monthlyTrend = useMemo(() => {
    const byMonth = new Map();

    for (const t of txs) {
      const monthKey = typeof t?.date === "string" ? t.date.slice(0, 7) : "";
      if (!/^\d{4}-\d{2}$/.test(monthKey)) continue;

      const curr = byMonth.get(monthKey) || { income: 0, expenses: 0 };
      if (t.type === "income") curr.income += Number(t.amount) || 0;
      else if (t.type === "expense") curr.expenses += Number(t.amount) || 0;
      byMonth.set(monthKey, curr);
    }

    const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "short" });

    return Array.from(byMonth.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([monthKey, totals]) => ({
        monthKey,
        month: monthFormatter.format(new Date(`${monthKey}-01T00:00:00Z`)),
        income: totals.income,
        expenses: totals.expenses,
      }));
  }, [txs]);

  const { prevMonthLabel, currMonthLabel, ytdChangePct, balanceDeltaVsPrev } = useMemo(() => {
    if (monthlyTrend.length === 0) {
      return { prevMonthLabel: "", currMonthLabel: "", ytdChangePct: 0, balanceDeltaVsPrev: 0 };
    }

    const curr = monthlyTrend[monthlyTrend.length - 1];
    const prev = monthlyTrend[monthlyTrend.length - 2];
    const first = monthlyTrend[0];

    const labelFormatter = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" });
    const toLabel = (monthKey) =>
      monthKey ? labelFormatter.format(new Date(`${monthKey}-01T00:00:00Z`)) : "";

    const currBal = (Number(curr?.income) || 0) - (Number(curr?.expenses) || 0);
    const prevBal = (Number(prev?.income) || 0) - (Number(prev?.expenses) || 0);
    const firstBal = (Number(first?.income) || 0) - (Number(first?.expenses) || 0);

    const ytdChangePct = firstBal !== 0 ? ((currBal - firstBal) / Math.abs(firstBal)) * 100 : 0;
    const balanceDeltaVsPrev = monthlyTrend.length >= 2 ? currBal - prevBal : 0;

    return {
      prevMonthLabel: toLabel(prev?.monthKey),
      currMonthLabel: toLabel(curr?.monthKey),
      ytdChangePct,
      balanceDeltaVsPrev,
    };
  }, [monthlyTrend]);

  const balanceTrendRangeLabel = useMemo(() => {
    if (monthlyTrend.length === 0) return "";

    const labelFormatter = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric" });
    const firstKey = monthlyTrend[0]?.monthKey;
    const lastKey = monthlyTrend[monthlyTrend.length - 1]?.monthKey;

    const firstLabel = firstKey ? labelFormatter.format(new Date(`${firstKey}-01T00:00:00Z`)) : "";
    const lastLabel = lastKey ? labelFormatter.format(new Date(`${lastKey}-01T00:00:00Z`)) : "";

    if (!firstLabel && !lastLabel) return "";
    if (!firstLabel || firstLabel === lastLabel) return lastLabel || firstLabel;
    return `${firstLabel}–${lastLabel}`;
  }, [monthlyTrend]);

  const income = useMemo(()=>txs.filter(t=>t.type==="income").reduce((a,t)=>a+t.amount,0),[txs]);
  const expenses = useMemo(()=>txs.filter(t=>t.type==="expense").reduce((a,t)=>a+t.amount,0),[txs]);
  const balance = income - expenses;

  const spendByCat = useMemo(()=>{
    const m={};
    txs.filter(t=>t.type==="expense").forEach(t=>{m[t.category]=(m[t.category]||0)+t.amount;});
    return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,6);
  },[txs]);

  const topCat = spendByCat[0];

  const filtered = useMemo(()=>{
    let r = [...txs];
    if(search) r=r.filter(t=>t.description.toLowerCase().includes(search.toLowerCase())||t.category.toLowerCase().includes(search.toLowerCase()));
    if(filterType!=="all") r=r.filter(t=>t.type===filterType);
    if(filterCat!=="all") r=r.filter(t=>t.category===filterCat);
    r.sort((a,b)=>{
      let va=a[sortBy], vb=b[sortBy];
      if(sortBy==="amount"){va=parseFloat(va);vb=parseFloat(vb);}
      if(va<vb) return sortDir==="asc"?-1:1;
      if(va>vb) return sortDir==="asc"?1:-1;
      return 0;
    });
    return r;
  },[txs,search,filterType,filterCat,sortBy,sortDir]);

  const { currExp, prevExp, expChange } = useMemo(() => {
    if (monthlyTrend.length === 0) return { currExp: 0, prevExp: 0, expChange: 0 };

    const curr = monthlyTrend[monthlyTrend.length - 1];
    const prev = monthlyTrend[monthlyTrend.length - 2];

    const currExp = Number(curr?.expenses) || 0;
    const prevExp = Number(prev?.expenses) || 0;
    const expChange = prevExp > 0 ? ((currExp - prevExp) / prevExp) * 100 : 0;

    return { currExp, prevExp, expChange };
  }, [monthlyTrend]);

  async function handleSave(form) {
    if(editTx) {
      try {
        const saved = await updateTransaction(editTx.id, form);
        const normalized =
          saved && typeof saved === "object"
            ? saved.id != null
              ? saved
              : saved._id != null
                ? { ...saved, id: saved._id }
                : saved
            : saved;

        setTxs(txs.map(t=>t.id===editTx.id?{...normalized,id:editTx.id}:t));
      } catch (err) {
        console.error(err);
        return;
      }
    } else {
      try {
        const saved = await createTransaction(form);
        const normalized =
          saved && typeof saved === "object"
            ? saved.id != null
              ? saved
              : saved._id != null
                ? { ...saved, id: saved._id }
                : saved
            : saved;

        setTxs([...txs, normalized]);
      } catch (err) {
        console.error(err);
        return;
      }
    }
    setModalOpen(false); setEditTx(null);
  }

  async function handleDelete(id) {
    setDeleteTargetId(id);
    setDeleteConfirmOpen(true);
  }

  async function confirmDelete() {
    if (deleteTargetId == null) return;
    setDeleteBusy(true);

    try {
      const res = await deleteTransaction(deleteTargetId);
      const ok = res && typeof res === "object" ? res.success !== false : Boolean(res);
      if (!ok) return;
      setTxs(txs.filter(t=>t.id!==deleteTargetId));
      setDeleteConfirmOpen(false);
      setDeleteTargetId(null);
    } catch (err) {
      console.error(err);
    } finally {
      setDeleteBusy(false);
    }
  }
  function exportCSV() { exportTransactionsCsv(txs); }

  const donutSegments = spendByCat.map(([cat,val])=>({label:cat,value:val,color:COLORS[cat]||"#666"}));
  const balanceTrend = useMemo(
    () => monthlyTrend.map((d) => ({ value: (Number(d.income) || 0) - (Number(d.expenses) || 0) })),
    [monthlyTrend]
  );

  const tabs = [{id:"dashboard",label:"Dashboard"},{id:"transactions",label:"Transactions"},{id:"insights",label:"Insights"}];

  return (
    <div style={s.app}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>

      {/* HEADER */}
      <header style={s.header}>
        <div style={s.logo}>
          <div style={s.logoMark}>📊</div>
          <span style={s.logoText}>Finova</span>
          <span style={{fontSize:"0.7rem",background:"rgba(76,175,142,0.15)",color:"#4caf8e",padding:"2px 8px",borderRadius:"20px",marginLeft:"4px",fontWeight:500}}>BETA</span>
        </div>
        <nav style={s.nav}>
          {tabs.map(t=>(
            <button key={t.id} style={s.navBtn(tab===t.id)} onClick={()=>setTab(t.id)}>{t.label}</button>
          ))}
        </nav>
        <div style={s.headerRight}>
          <span style={s.roleBadge(role)}>{role.toUpperCase()}</span>
          <select style={s.roleSelect} value={role} onChange={e=>setRole(e.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </header>

      <main style={s.main}>
        {tab === "dashboard" && (
          <DashboardPage
            s={s}
            balance={balance}
            income={income}
            expenses={expenses}
            expChange={expChange}
            monthlyTrend={monthlyTrend}
            ytdChangePct={ytdChangePct}
            balanceDeltaVsPrev={balanceDeltaVsPrev}
            prevMonthLabel={prevMonthLabel}
            currMonthLabel={currMonthLabel}
            balanceTrendRangeLabel={balanceTrendRangeLabel}
            balanceTrend={balanceTrend}
            spendByCat={spendByCat}
            donutSegments={donutSegments}
            txs={txs}
            setTab={setTab}
          />
        )}

        {tab === "transactions" && (
          <TransactionsPage
            s={s}
            role={role}
            filtered={filtered}
            search={search}
            setSearch={setSearch}
            filterType={filterType}
            setFilterType={setFilterType}
            filterCat={filterCat}
            setFilterCat={setFilterCat}
            sortBy={sortBy}
            sortDir={sortDir}
            setSortBy={setSortBy}
            setSortDir={setSortDir}
            onExportCsv={exportCSV}
            onAdd={() => {
              setEditTx(null);
              setModalOpen(true);
            }}
            onEdit={(tx) => {
              setEditTx(tx);
              setModalOpen(true);
            }}
            onDelete={handleDelete}
          />
        )}

        {tab === "insights" && (
          <InsightsPage
            s={s}
            topCat={topCat}
            expenses={expenses}
            prevExp={prevExp}
            currExp={currExp}
            prevMonthLabel={prevMonthLabel}
            currMonthLabel={currMonthLabel}
            expChange={expChange}
            balance={balance}
            income={income}
            spendByCat={spendByCat}
            txs={txs}
          />
        )}
      </main>

      {/* MODAL */}
      <Modal open={modalOpen} onClose={()=>{setModalOpen(false);setEditTx(null);}} title={editTx?"Edit Transaction":"New Transaction"}>
        <TxForm initial={editTx} onSave={handleSave} onCancel={()=>{setModalOpen(false);setEditTx(null);}}/>
      </Modal>

      <Modal
        open={deleteConfirmOpen}
        onClose={() => {
          if (deleteBusy) return;
          setDeleteConfirmOpen(false);
          setDeleteTargetId(null);
        }}
        title="Delete transaction?"
      >
        <div style={{ display: "grid", gap: "14px" }}>
          <div style={{ color: "#c9d6e5", lineHeight: 1.45 }}>
            {(() => {
              const tx = txs.find((t) => t?.id === deleteTargetId);
              const desc =
                tx && typeof tx?.description === "string" && tx.description.trim()
                  ? tx.description.trim()
                  : null;
              return desc
                ? `Are you sure you want to delete '${desc}'? This can’t be undone.`
                : "Are you sure you want to delete this transaction? This can’t be undone.";
            })()}
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button
              type="button"
              disabled={deleteBusy}
              onClick={() => {
                setDeleteConfirmOpen(false);
                setDeleteTargetId(null);
              }}
              style={{
                padding: "10px 14px",
                borderRadius: "10px",
                border: "1px solid #1e3050",
                background: "#0d1525",
                color: "#e8f0fa",
                cursor: deleteBusy ? "not-allowed" : "pointer",
                fontWeight: 600,
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={deleteBusy}
              onClick={confirmDelete}
              style={{
                padding: "10px 14px",
                borderRadius: "10px",
                border: "1px solid rgba(255,77,79,0.35)",
                background: "linear-gradient(135deg, rgba(255,77,79,0.95), rgba(196,43,45,0.95))",
                color: "#ffffff",
                cursor: deleteBusy ? "not-allowed" : "pointer",
                fontWeight: 700,
                letterSpacing: "0.01em",
                boxShadow: "0 10px 20px rgba(255,77,79,0.12)",
              }}
            >
              {deleteBusy ? "Deleting…" : "Delete"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
