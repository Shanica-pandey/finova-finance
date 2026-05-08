export function exportTransactionsCsv(txs) {
  const rows = [
    ["Date", "Description", "Category", "Type", "Amount"],
    ...txs.map((t) => [t.date, t.description, t.category, t.type, t.amount]),
  ];
  const csv = rows.map((r) => r.join(",")).join("\n");
  const a = document.createElement("a");
  a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
  a.download = "transactions.csv";
  a.click();
}

