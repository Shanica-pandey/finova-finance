const BASE_URL = "http://localhost:5000/api/transactions";

function normalizeTransaction(tx) {
  if (!tx || typeof tx !== "object") return tx;
  if (tx.id != null) return tx;
  if (tx._id == null) return tx;

  const { _id, ...rest } = tx;
  return { id: _id, ...rest };
}

function normalizeTransactions(data) {
  if (!Array.isArray(data)) return [];
  return data.map(normalizeTransaction);
}

async function parseJsonSafe(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function fetchTransactions() {
  try {
    const res = await fetch(BASE_URL, { method: "GET" });
    const result = await parseJsonSafe(res);

    if (!res.ok) return [];
    if (!result || typeof result !== "object") return [];

    return normalizeTransactions(result.data);
  } catch {
    return [];
  }
}

export async function createTransaction(tx) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tx ?? {}),
  });

  const result = await parseJsonSafe(res);
  if (!res.ok) {
    const message =
      (result && (result.message || result.error)) || "Failed to create transaction.";
    throw new Error(message);
  }

  const created = result && typeof result === "object" ? result.data : null;
  return normalizeTransaction(created);
}

export async function deleteTransaction(id) {
  if (id == null || id === "") {
    return { success: false, message: "Transaction id is required." };
  }

  try {
    const res = await fetch(`${BASE_URL}/${encodeURIComponent(String(id))}`, {
      method: "DELETE",
    });

    const result = await parseJsonSafe(res);

    if (!res.ok) {
      const message =
        (result && (result.message || result.error)) || "Failed to delete transaction.";
      return { success: false, message };
    }

    if (result && typeof result === "object") return result;
    return { success: true };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Failed to delete transaction.",
    };
  }
}

export async function updateTransaction(id, updatedTx) {
  const txId = id == null ? "" : String(id);
  if (!txId) throw new Error("Transaction id is required.");

  const res = await fetch(`${BASE_URL}/${encodeURIComponent(txId)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedTx ?? {}),
  });

  const result = await parseJsonSafe(res);
  if (!res.ok) {
    const message =
      (result && (result.message || result.error)) || "Failed to update transaction.";
    throw new Error(message);
  }

  const updated = result && typeof result === "object" ? result.data : null;
  return normalizeTransaction(updated);
}

