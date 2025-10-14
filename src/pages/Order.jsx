import { useMemo } from "react";
import { useBeverageStore } from "@/store/useBeverageStore";
import { groupBy } from "@/utils/calc";

// quick CSV helper
function toCSV(rows, headers) {
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const head = headers.map(esc).join(",");
  const body = rows.map(r => headers.map(h => esc(r[h])).join(",")).join("\n");
  return head + "\n" + body;
}
function download(filename, text) {
  const blob = new Blob([text], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

export default function Order(){
  const {
    order = [],
    incOrderQty, decOrderQty, setOrderQty,
    removeFromOrder, clearOrder, orderCount
  } = useBeverageStore();

  const grouped = useMemo(() => {
    return groupBy(order, it => it.category || "Other");
  }, [order]);

  const totalLines = order.length;
  const totalQty = useMemo(() => order.reduce((a, it) => a + (it.qty || 0), 0), [order]);

  const exportCSV = () => {
    const csv = toCSV(order, ["category","name","qty","id"]);
    download(`booze-order-${new Date().toISOString().slice(0,10)}.csv`, csv);
  };

  return (
    <main className="container" style={{ paddingBottom: 96 }}>
      <h1 className="mb-2" style={{ fontSize: 28, fontWeight: 800 }}>Order</h1>
      <div className="mb-4" style={{ color: "var(--muted)" }}>
        {totalLines} lines • {totalQty} total units
      </div>

      {order.length === 0 ? (
        <div className="card" style={{ padding: 16 }}>
          Your order is empty. Go back to <span style={{ fontWeight: 700 }}>Count</span> to add items.
        </div>
      ) : (
        Object.entries(grouped).map(([cat, rows]) => (
          <section key={cat} className="section">
            <div className="card">
              <div className="card-header">
                <span className="title">{cat}</span>
              </div>
              <div className="card-body">
                <div className="stack">
                  {rows.map(it => (
                    <div key={it.id} className="item">
                      <div className="item-meta">
                        <div className="item-name">{it.name}</div>
                      </div>

                      <div className="counter" aria-label={`Quantity controls for ${it.name}`}>
                        <button className="btn-icon" onClick={() => decOrderQty(it.id)} aria-label="decrease">–</button>
                        <div className="counter-value">{it.qty ?? 0}</div>
                        <button className="btn-icon" onClick={() => incOrderQty(it.id)} aria-label="increase">+</button>
                      </div>

                      <button
                        className="btn"
                        onClick={() => removeFromOrder(it.id)}
                        aria-label={`Remove ${it.name}`}
                        style={{ marginLeft: 8 }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))
      )}

      {/* Sticky footer actions */}
      <div className="sticky">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="btn" onClick={exportCSV} style={{ flex: 1 }}>
            Export CSV
          </button>
          <button className="btn" onClick={() => window.print()} style={{ flex: 1 }}>
            Print
          </button>
          <button className="btn" onClick={clearOrder} style={{ flex: 1 }}>
            Clear Order
          </button>
        </div>
      </div>
    </main>
  );
}
