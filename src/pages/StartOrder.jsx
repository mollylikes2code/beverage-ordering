// src/pages/StartOrder.jsx
import React, { useMemo, useState } from "react";
import { useBeverageStore } from "@/store/useBeverageStore";
import BottomNav from "@/components/BottomNav";

function cx(...xs){ return xs.filter(Boolean).join(" "); }
const q = (n) => Math.max(0, Number(n) || 0);

// Printable order summary (simple, uses window.print for PDF)
function OrderSummaryPreview({ open, onClose, lines }){
  if(!open) return null;
  const totalLines = lines.length;
  const totalQty = lines.reduce((s, l) => s + q(l.qty), 0);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-neutral-950 shadow-xl">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h3 className="text-base font-semibold">Order Summary (Preview)</h3>
          <button onClick={onClose} className="rounded-xl px-3 py-1 text-xs bg-white/10 hover:bg-white/20">Close</button>
        </div>

        {/* Printable content */}
        <div className="p-4 text-sm">
          <div className="mb-3 text-neutral-300">Date: {new Date().toLocaleString()}</div>
          <table className="w-full text-sm border border-white/10">
            <thead className="bg-white/5 text-neutral-300">
              <tr>
                <th className="text-left p-2 border-b border-white/10">Item</th>
                <th className="text-left p-2 border-b border-white/10">Category</th>
                <th className="text-right p-2 border-b border-white/10">Qty</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((l) => (
                <tr key={l.id} className="border-b border-white/5">
                  <td className="p-2">{l.name}</td>
                  <td className="p-2 text-neutral-300">{l.category}</td>
                  <td className="p-2 text-right tabular-nums">{q(l.qty)}</td>
                </tr>
              ))}
              <tr>
                <td className="p-2 font-medium">Totals</td>
                <td className="p-2 text-neutral-300">{totalLines} lines</td>
                <td className="p-2 text-right tabular-nums font-medium">{totalQty}</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-4 flex gap-2">
            <button onClick={()=>window.print()} className="h-10 rounded-xl px-4 text-sm bg-emerald-600 hover:bg-emerald-500">
              Print / Save as PDF
            </button>
            <button onClick={onClose} className="h-10 rounded-xl px-4 text-sm bg-white/10 hover:bg-white/20">
              Back to Cart
            </button>
          </div>

          <p className="mt-2 text-[11px] text-neutral-400">
            Tip: Printing to PDF will create the final document to send to vendors.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function StartOrder(){
  const items = useBeverageStore(s => s.items);
  const order = useBeverageStore(s => s.order);
  const addItemsToOrder = useBeverageStore(s => s.addItemsToOrder);
  const removeFromOrder = useBeverageStore(s => s.removeFromOrder);
  const setOrderQty = useBeverageStore(s => s.setOrderQty);
  const incOrderQty = useBeverageStore(s => s.incOrderQty);
  const decOrderQty = useBeverageStore(s => s.decOrderQty);
  const clearOrder = useBeverageStore(s => s.clearOrder);

  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState(()=> new Set());
  const [showCart, setShowCart] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const filtered = useMemo(() => {
    const ql = query.trim().toLowerCase();
    if(!ql) return (items || []); // ✅ ensure it's always an array
    return (items || []).filter(it =>
      (it.name || "").toLowerCase().includes(ql) ||
      (it.category || "").toLowerCase().includes(ql)
    );
  }, [items, query]);

  function toggle(id){
    setChecked(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }

  function selectAllVisible(){
    setChecked(new Set(filtered.map(it => it.id)));
  }
  function clearSelection(){
    setChecked(new Set());
  }

  function addSelectionToCart(){
    if(checked.size === 0) return;
    const toAdd = (items || [])
      .filter(it => checked.has(it.id))
      .map(it => ({ id: it.id, name: it.name, category: it.category, qty: 1 })); // default qty=1
    if(toAdd.length){
      addItemsToOrder(toAdd);
      setShowCart(true);
    }
  }

  const totals = useMemo(() => {
    const lines = order.length;
    const bottles = order.reduce((s, l) => s + q(l.qty), 0);
    return { lines, bottles };
  }, [order]);

  return (
    <div className="min-h-screen w-full bg-neutral-950 text-neutral-100 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-3 sm:px-4 py-3 flex items-center justify-between">
          <h1 className="text-base sm:text-lg font-semibold tracking-tight">Start Order</h1>
          <div className="text-[11px] sm:text-xs text-neutral-400">Skip counting • Select items → Add to Cart</div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="mx-auto max-w-6xl px-3 sm:px-4 py-3 flex items-center gap-2">
        <input
          value={query}
          onChange={e=>setQuery(e.target.value)}
          placeholder="Search beverages…"
          className="flex-1 rounded-xl bg-neutral-900 border border-white/10 px-3 py-2 text-sm"
        />
        <button onClick={selectAllVisible} className="rounded-xl px-3 py-2 text-sm bg-white/10 hover:bg-white/20">Select All</button>
        <button onClick={clearSelection} className="rounded-xl px-3 py-2 text-sm bg-white/10 hover:bg-white/20">Clear</button>
        <button
          onClick={addSelectionToCart}
          disabled={checked.size === 0}
          className={cx(
            "rounded-xl px-3 py-2 text-sm",
            checked.size ? "bg-indigo-500 hover:bg-indigo-400" : "bg-neutral-700 cursor-not-allowed"
          )}
        >
          Add to Cart
        </button>
      </div>

      {/* Checkbox list */}
      <div className="mx-auto max-w-6xl px-3 sm:px-4 pb-4">
        <div className="grid gap-2 sm:grid-cols-2">
          {filtered.map((it) => (
            <label key={it.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
              <input
                type="checkbox"
                checked={checked.has(it.id)}
                onChange={()=>toggle(it.id)}
                className="h-5 w-5"
              />
              <div className="flex-1">
                <div className="text-sm font-medium">{it.name}</div>
                <div className="text-xs text-neutral-300">{it.category} {it.size ? `• ${it.size}` : ""}</div>
              </div>
            </label>
          ))}
          {filtered.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-neutral-400">
              No items match your search.
            </div>
          )}
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-black/60 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-neutral-950 shadow-xl">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <h3 className="text-base font-semibold">Cart</h3>
              <button onClick={()=>setShowCart(false)} className="rounded-xl px-3 py-1 text-xs bg-white/10 hover:bg-white/20">Back to items</button>
            </div>

            <div className="p-4 space-y-3">
              {order.length === 0 && (
                <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center text-neutral-400">
                  Cart is empty — select items and click “Add to Cart”.
                </div>
              )}
              {order.map(line => (
                <div key={line.id} className="rounded-xl border border-white/10 bg-white/5 p-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium">{line.name}</div>
                    <div className="text-xs text-neutral-300">{line.category}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button aria-label="decrease" onClick={()=>decOrderQty(line.id, 1)} className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 text-lg leading-none">−</button>
                    <input
                      type="number"
                      min={0}
                      value={q(line.qty)}
                      onChange={e=>setOrderQty(line.id, e.target.value)}
                      className="w-20 h-10 rounded-xl bg-neutral-900 border border-white/10 px-2 text-center tabular-nums"
                    />
                    <button aria-label="increase" onClick={()=>incOrderQty(line.id, 1)} className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 text-lg leading-none">+</button>
                  </div>
                  <button onClick={()=>removeFromOrder(line.id)} className="rounded-xl px-3 py-2 text-xs bg-white/10 hover:bg-white/20">Remove</button>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-white/10 flex items-center justify-between">
              <div className="text-sm text-neutral-300">
                Lines: <span className="text-neutral-100 tabular-nums">{totals.lines}</span> • Bottles:{" "}
                <span className="text-neutral-100 tabular-nums">{totals.bottles}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>setShowSummary(true)} disabled={!order.length}
                  className={cx("h-10 rounded-xl px-4 text-sm",
                    order.length ? "bg-emerald-600 hover:bg-emerald-500" : "bg-neutral-700 cursor-not-allowed")}>
                  Complete Order
                </button>
                <button onClick={()=>{ clearOrder(); }} className="h-10 rounded-xl px-4 text-sm bg-white/10 hover:bg-white/20">
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating View Cart Button */}
      {order.length > 0 && (
        <button
          onClick={()=>setShowCart(true)}
          className="fixed right-4 bottom-24 sm:bottom-28 z-40 rounded-full px-4 py-2 bg-indigo-600 hover:bg-indigo-500 shadow-lg"
        >
          View Cart ({order.length})
        </button>
      )}

      {/* Summary / PDF Preview */}
      <OrderSummaryPreview open={showSummary} onClose={()=>setShowSummary(false)} lines={order} />

      <BottomNav />
    </div>
  );
}
